<?php

namespace App\Service;

use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Contracts\HttpClient\Exception\TransportExceptionInterface;
use Symfony\Contracts\HttpClient\HttpClientInterface;

class ApiSignalements
{
    public function __construct(
        private HttpClientInterface $client,
        #[Autowire(env: 'API_URL')] private string $apiUrl,
        #[Autowire(env: 'API_JETON_CITOYEN')] private string $jetonCitoyen,
        #[Autowire(env: 'API_JETON_LECTURE')] private string $jetonLecture,
    ) {
    }

    /**
     * @return array{statut: int, donnees: array}
     */
    public function creer(array $donnees, string $cleIdempotence): array
    {
        try {
            $reponse = $this->client->request('POST', $this->apiUrl.'/signalements', [
                'headers' => [
                    'Authorization' => 'Bearer '.$this->jetonCitoyen,
                    'Idempotency-Key' => $cleIdempotence,
                ],
                'json' => $donnees,
                'timeout' => 5,
            ]);
            $statut = $reponse->getStatusCode();
            $corps = $reponse->toArray(false);
        } catch (TransportExceptionInterface) {
            throw new ApiIndisponibleException();
        }

        if ($statut >= 500) {
            throw new ApiIndisponibleException();
        }

        return ['statut' => $statut, 'donnees' => $corps];
    }
    public function lire(int $id): ?array
    {
        try {
            $reponse = $this->client->request('GET', $this->apiUrl.'/signalements/'.$id, [
                'headers' => ['Authorization' => 'Bearer '.$this->jetonLecture],
                'timeout' => 5,
            ]);
            $statut = $reponse->getStatusCode();
            $corps = $reponse->toArray(false);
        } catch (TransportExceptionInterface) {
            throw new ApiIndisponibleException();
        }

        if (404 === $statut) {
            return null;
        }
        if ($statut >= 400) {
            throw new ApiIndisponibleException();
        }

        return $corps;
    }
}
