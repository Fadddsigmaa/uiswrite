<?php

namespace App\Filament\Resources\ParaphraseResource\Pages;

use App\Filament\Resources\ParaphraseResource;
use Filament\Actions;
use Filament\Resources\Pages\ListRecords;

class ListParaphrases extends ListRecords
{
    protected static string $resource = ParaphraseResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\CreateAction::make(),
        ];
    }
}
