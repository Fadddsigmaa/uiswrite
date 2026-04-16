<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ParaphraseDetail extends Model
{
    public $timestamps = false; // Kita pakai created_at saja
    protected $fillable = ['paraphrase_id', 'kata_asli', 'kata_hasil'];

    public function paraphrase() {
        return $this->belongsTo(Paraphrase::class);
    }
}
