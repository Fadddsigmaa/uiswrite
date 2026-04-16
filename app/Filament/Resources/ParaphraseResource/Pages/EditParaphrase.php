<?php

namespace App\Filament\Resources\ParaphraseResource\Pages;

use App\Filament\Resources\ParaphraseResource;
use Filament\Actions;
use Filament\Resources\Pages\EditRecord;

class EditParaphrase extends EditRecord
{
    protected static string $resource = ParaphraseResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\DeleteAction::make(),
        ];
    }
}
