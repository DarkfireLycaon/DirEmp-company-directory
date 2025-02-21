<?php

namespace App\Models;

use App\Models\User;
use App\Models\Categoria;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Empresa extends Model
{
    use HasFactory;
    protected $guarded=[];

    public function categoria(){
        return $this->belongsTo(Categoria::class);
    }
    public function user(){
        return $this->belongsTo(User::class);
    }
    
}
