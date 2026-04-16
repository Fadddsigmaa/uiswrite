<?php

namespace App\Filament\Resources;

use App\Filament\Resources\SynonymResource\Pages;
use App\Filament\Resources\SynonymResource\RelationManagers;
use App\Models\Synonym;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;

class SynonymResource extends Resource
{
    protected static ?string $model = Synonym::class;

    protected static ?string $navigationIcon = 'heroicon-o-rectangle-stack';

    public static function form(Form $form): Form
{
    return $form->schema([
        Forms\Components\TextInput::make('kata_asli')->required(),
        Forms\Components\TextInput::make('kata_pengganti')->required(),
    ]);
}

public static function table(Table $table): Table
{
    return $table->columns([
        Tables\Columns\TextColumn::make('kata_asli')->searchable()->sortable(),
        Tables\Columns\TextColumn::make('kata_pengganti')->searchable(),
        Tables\Columns\TextColumn::make('created_at')->dateTime()->sortable(),
    ]);
}

    public static function getRelations(): array
    {
        return [
            //
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListSynonyms::route('/'),
            'create' => Pages\CreateSynonym::route('/create'),
            'edit' => Pages\EditSynonym::route('/{record}/edit'),
        ];
    }
}
