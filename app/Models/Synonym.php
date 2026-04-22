<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Synonym extends Model
{
    // Pastikan kolom ini sama persis dengan yang ada di database phpMyAdmin
    protected $fillable = ['kata_asli', 'kata_pengganti'];
}
