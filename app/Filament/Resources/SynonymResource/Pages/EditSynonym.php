<?php

namespace App\Filament\Resources\SynonymResource\Pages;

use App\Filament\Resources\SynonymResource;
use Filament\Actions;
use Filament\Resources\Pages\EditRecord;

class EditSynonym extends EditRecord
{
    protected static string $resource = SynonymResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\DeleteAction::make(),
        ];
    }
}
