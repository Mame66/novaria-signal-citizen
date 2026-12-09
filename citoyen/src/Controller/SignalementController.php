<?php

namespace App\Controller;

use App\Form\SignalementType;
use App\Service\ApiIndisponibleException;
use App\Service\ApiSignalements;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Form\FormError;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class SignalementController extends AbstractController
{
    private const LIBELLES_STATUT = [
        'submitted' => 'Déposé',
        'in_progress' => 'En cours de traitement',
        'resolved' => 'Résolu',
        'rejected' => 'Non retenu',
    ];

    private const ERREURS_API = [
        'title' => ['titre', 'Le titre doit contenir entre 5 et 80 caractères.'],
        'category' => ['categorie', 'Choisissez une catégorie.'],
        'district' => ['quartier', 'Choisissez un quartier.'],
        'description' => ['description', 'La description doit contenir au moins 20 caractères.'],
    ];

    #[Route('/', name: 'accueil')]
    public function accueil(): Response
    {
        return $this->redirectToRoute('signalement_nouveau');
    }

    #[Route('/signalements/nouveau', name: 'signalement_nouveau', methods: ['GET', 'POST'])]
    public function nouveau(Request $request, ApiSignalements $api): Response
    {
        $form = $this->createForm(SignalementType::class, ['idempotence' => bin2hex(random_bytes(16))]);
        $form->handleRequest($request);

        if ($form->isSubmitted() && $form->isValid()) {
            $saisie = $form->getData();

            try {
                $reponse = $api->creer([
                    'title' => trim((string) $saisie['titre']),
                    'category' => $saisie['categorie'],
                    'district' => $saisie['quartier'],
                    'description' => trim((string) $saisie['description']),
                ], (string) $saisie['idempotence']);
            } catch (ApiIndisponibleException) {
                $form->addError(new FormError('Le service est momentanément indisponible. Votre saisie est conservée : réessayez dans un instant.'));

                return $this->render('signalement/nouveau.html.twig', ['form' => $form], new Response(null, 503));
            }

            // 201 = créé, 200 = déjà créé avec ce jeton : dans les deux cas, on va au suivi
            if (\in_array($reponse['statut'], [200, 201], true)) {
                $signalement = $reponse['donnees'];
                $this->memoriser($request, $signalement['id']);
                $this->addFlash('succes', 'Votre signalement '.$signalement['reference'].' a bien été envoyé.');

                // Post/Redirect/Get : 303 vers une page en GET, F5 ne renvoie rien
                return $this->redirectToRoute('signalement_suivi', ['id' => $signalement['id']], Response::HTTP_SEE_OTHER);
            }

            if (422 === $reponse['statut']) {
                foreach ($reponse['donnees']['fields'] ?? [] as $champApi => $message) {
                    [$champ, $texte] = self::ERREURS_API[$champApi] ?? [null, $message];
                    $champ ? $form->get($champ)->addError(new FormError($texte)) : $form->addError(new FormError($texte));
                }
            } else {
                $form->addError(new FormError('Le signalement n\'a pas pu être envoyé (erreur '.$reponse['statut'].').'));
            }
        }

        // render() répond 422 si formulaire soumis est invalide
        return $this->render('signalement/nouveau.html.twig', ['form' => $form]);
    }

    #[Route('/mes-signalements', name: 'signalement_liste', methods: ['GET'])]
    public function liste(Request $request, ApiSignalements $api): Response
    {
        $signalements = [];
        $erreur = false;

        try {
            foreach (array_reverse($this->ids($request)) as $id) {
                if ($signalement = $api->lire($id)) {
                    $signalements[] = $signalement;
                }
            }
        } catch (ApiIndisponibleException) {
            $erreur = true;
        }

        return $this->render('signalement/liste.html.twig', [
            'signalements' => $signalements,
            'erreur' => $erreur,
            'libelles' => self::LIBELLES_STATUT,
        ]);
    }

    #[Route('/signalements/{id}', name: 'signalement_suivi', requirements: ['id' => '\d+'], methods: ['GET'])]
    public function suivi(int $id, Request $request, ApiSignalements $api): Response
    {
        return $this->render('signalement/suivi.html.twig', $this->lireSiAutorise($id, $request, $api));
    }

    // Fragment rechargé toutes les 10 s par Turbo dans la page de suivi
    #[Route('/signalements/{id}/statut', name: 'signalement_statut', requirements: ['id' => '\d+'], methods: ['GET'])]
    public function statut(int $id, Request $request, ApiSignalements $api): Response
    {
        return $this->render('signalement/_statut.html.twig', $this->lireSiAutorise($id, $request, $api));
    }

    private function lireSiAutorise(int $id, Request $request, ApiSignalements $api): array
    {
        if (!\in_array($id, $this->ids($request), true)) {
            throw $this->createNotFoundException();
        }

        try {
            $signalement = $api->lire($id);
        } catch (ApiIndisponibleException) {
            return ['signalement' => null, 'erreur' => true, 'id' => $id, 'libelles' => self::LIBELLES_STATUT];
        }

        if (!$signalement) {
            throw $this->createNotFoundException();
        }

        return ['signalement' => $signalement, 'erreur' => false, 'id' => $id, 'libelles' => self::LIBELLES_STATUT];
    }

    /** @return int[] */
    private function ids(Request $request): array
    {
        return $request->getSession()->get('mes_signalements', []);
    }

    private function memoriser(Request $request, int $id): void
    {
        $ids = $this->ids($request);
        if (!\in_array($id, $ids, true)) {
            $ids[] = $id;
        }
        $request->getSession()->set('mes_signalements', $ids);
    }
}
