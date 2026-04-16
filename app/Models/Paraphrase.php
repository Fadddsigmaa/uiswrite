<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Paraphrase extends Model
{
    protected $fillable = ['user_id', 'input_text', 'output_text', 'level', 'mode'];

    public function details() {
        return $this->hasMany(ParaphraseDetail::class);
    }
}
