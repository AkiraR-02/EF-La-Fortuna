<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Models\Reserva;

class ReservaController extends Controller
{
    public function index()
    {
        $reservas = DB::table('reserva')
            ->join('mesa', 'reserva.mesa', '=', 'mesa.idmesa')
            ->select(
                'reserva.*',
                'mesa.nombremessa',
                'mesa.ubicacionmesa'
            )
            ->orderByDesc('reserva.idreserva')
            ->get();

        return response()->json($reservas, 200);
    }

    public function store(Request $request)
    {
        try {
            $request->validate([
                'nombrecliente' => 'required|string|max:100',
                'telefono' => 'required|string|max:20',
                'correo' => 'required|email|max:100',
                'mesa' => 'required|integer|exists:mesa,idmesa',
                'fechareserva' => 'required|date',
                'horainicio' => 'required|string|max:20',
                'cantidadpersonas' => 'required|integer|min:1',
                'motivo' => 'nullable|string|max:200',
                'tipopago' => 'nullable|string|max:50',
                'monto' => 'nullable|numeric|min:0',
            ]);

            $horafin = $request->horafin;
            if (!$horafin) {
                $timestamp = strtotime($request->horainicio);
                $horafin = $timestamp ? date('H:i', strtotime('+2 hours', $timestamp)) : $request->horainicio;
            }

            $monto = $request->monto !== null ? $request->monto : ($request->cantidadpersonas * 10);

            $objreserva = Reserva::create([
                'nombrecliente' => $request->nombrecliente,
                'telefono' => $request->telefono,
                'correo' => $request->correo,
                'mesa' => $request->mesa,
                'fechareserva' => $request->fechareserva,
                'horainicio' => $request->horainicio,
                'horafin' => $horafin,
                'cantidadpersonas' => $request->cantidadpersonas,
                'motivo' => $request->motivo ?: null,
                'tipopago' => $request->tipopago ?: 'Tarjeta',
                'monto' => $monto,
                'fechasistema' => date('Y-m-d'),
                'usuario' => 1,
                'estadoreserva' => 1,
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Reserva registrada correctamente',
                'data' => $objreserva,
            ], 201);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'errors' => $e->errors(),
                'message' => 'Errores de validación',
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Ocurrió un error al registrar la reserva.',
                'error_detail' => $e->getMessage(),
            ], 500);
        }
    }

    public function show(string $id)
    {
        $reserva = Reserva::find($id);

        if (!$reserva) {
            return response()->json(['message' => 'Reserva no encontrada'], 404);
        }

        return response()->json($reserva, 200);
    }

    public function update(Request $request, string $id)
    {
        $request->validate([
            'estadoreserva' => 'required|boolean',
        ]);

        $reserva = Reserva::find($id);

        if (!$reserva) {
            return response()->json(['message' => 'Reserva no encontrada'], 404);
        }

        $reserva->update([
            'estadoreserva' => $request->estadoreserva,
        ]);

        return response()->json(['message' => 'Estado de la reserva actualizado correctamente'], 200);
    }

    public function destroy(string $id)
    {
        $reserva = Reserva::find($id);

        if (!$reserva) {
            return response()->json(['message' => 'Reserva no encontrada'], 404);
        }

        $reserva->delete();

        return response()->json(['message' => 'Reserva eliminada correctamente'], 200);
    }
}
