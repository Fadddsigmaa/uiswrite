<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Synonym extends Model
{
    protected $fillable = ['kata_asli', 'kata_pengganti'];
}
