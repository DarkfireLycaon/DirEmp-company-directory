<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Comment extends Model
{
    use HasFactory;

    protected $fillable = ['user_id', 'empresa_id', 'comment'];

    public function user() {
        return $this->belongsTo(User::class);
    }

    public function empresa() {
        return $this->belongsTo(Empresa::class, 'company_id'); // Relación con Empresa
    }
}
