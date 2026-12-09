<?php

namespace App\Form;

use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Extension\Core\Type\ChoiceType;
use Symfony\Component\Form\Extension\Core\Type\HiddenType;
use Symfony\Component\Form\Extension\Core\Type\TextareaType;
use Symfony\Component\Form\Extension\Core\Type\TextType;
use Symfony\Component\Form\FormBuilderInterface;

/** Champs du formulaire de dépôt */
class SignalementType extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        $builder
            ->add('titre', TextType::class, [
                'label' => 'Titre',
                'help' => 'Entre 5 et 80 caractères. Exemple : Lampadaire éteint rue Neuve',
                'attr' => ['maxlength' => 80, 'autocomplete' => 'off'],
            ])
            ->add('categorie', ChoiceType::class, [
                'label' => 'Catégorie',
                'placeholder' => 'Choisissez une catégorie',
                'choices' => [
                    'Éclairage' => 'eclairage',
                    'Voirie' => 'voirie',
                    'Propreté' => 'proprete',
                    'Mobilier urbain' => 'mobilier',
                ],
            ])
            ->add('quartier', ChoiceType::class, [
                'label' => 'Quartier',
                'placeholder' => 'Choisissez un quartier',
                'choices' => ['Centre' => 'Centre', 'Nord' => 'Nord', 'Sud' => 'Sud'],
            ])
            ->add('description', TextareaType::class, [
                'label' => 'Description',
                'help' => 'Au moins 20 caractères : où exactement, depuis quand…',
                'attr' => ['rows' => 5, 'maxlength' => 1000],
            ])
            ->add('idempotence', HiddenType::class);
    }
}
