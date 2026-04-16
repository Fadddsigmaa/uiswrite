<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ParaphraseResource\Pages;
use App\Filament\Resources\ParaphraseResource\RelationManagers;
use App\Models\Paraphrase;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;

class ParaphraseResource extends Resource
{
    protected static ?string $model = Paraphrase::class;

    protected static ?string $navigationIcon = 'heroicon-o-rectangle-stack';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                //
            ]);
    }

    public static function table(Table $table): Table
{
    return $table->columns([
        Tables\Columns\TextColumn::make('created_at')->dateTime()->label('Waktu')->sortable(),
        Tables\Columns\TextColumn::make('level')->badge()->color(fn (string $state): string => match ($state) {
            'ringan' => 'gray',
            'sedang' => 'warning',
            'formal' => 'success',
        }),
        Tables\Columns\TextColumn::make('mode')->badge(),
        Tables\Columns\TextColumn::make('input_text')->limit(50),
        Tables\Columns\TextColumn::make('output_text')->limit(50),
    ])
    ->filters([
        Tables\Filters\SelectFilter::make('level')->options([
            'ringan' => 'Ringan',
            'sedang' => 'Sedang',
            'formal' => 'Formal',
        ]),
    ])
    ->actions([
        Tables\Actions\ViewAction::make(),
        Tables\Actions\DeleteAction::make(),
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
            'index' => Pages\ListParaphrases::route('/'),
            'create' => Pages\CreateParaphrase::route('/create'),
            'edit' => Pages\EditParaphrase::route('/{record}/edit'),
        ];
    }
}
