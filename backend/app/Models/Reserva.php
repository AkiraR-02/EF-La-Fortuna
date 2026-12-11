<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Reserva extends Model
{
    protected $table = 'reserva';
    protected $primaryKey = 'idreserva';
    public $timestamps = false;
    protected $fillable = [
        'idreserva',
        'nombrecliente',
        'telefono',
        'correo',
        'mesa',
        'fechareserva',
        'horainicio',
        'horafin',
        'cantidadpersonas',
        'motivo',
        'tipopago',
        'monto',
        'fechasistema',
        'usuario',
        'estadoreserva',
    ];
}
