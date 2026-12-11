<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Mesa;

class MesaController extends Controller
{
    public function index()
    {
        $mesas = Mesa::all();
        return response()->json($mesas, 200);
    }

    public function store(Request $request)
    {
        try {
            $request->validate([
                'nombremessa' => 'required|string|max:10|unique:mesa,nombremessa',
                'cantidadsillas' => 'required|integer|min:1',
                'ubicacionmesa' => 'required|string|max:100',
            ]);

            $siguienteId = (Mesa::max('idmesa') ?? 0) + 1;
            $codigo = 'MES-' . str_pad($siguienteId, 3, '0', STR_PAD_LEFT);

            $objmesa = Mesa::create([
                'codigoinventario' => $request->codigoinventario ?: $codigo,
                'nombremessa' => $request->nombremessa,
                'descripcionmesa' => $request->descripcionmesa ?: $request->nombremessa . ' - ' . $request->ubicacionmesa,
                'ubicacionmesa' => $request->ubicacionmesa,
                'cantidadsillas' => $request->cantidadsillas,
                'fecharegistro' => date('Y-m-d'),
                'usuario' => 1,
                'estadouso' => 0,
                'estadogeneral' => 1,
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Mesa registrada correctamente',
                'data' => $objmesa,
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
                'message' => 'Ocurrió un error al registrar la mesa.',
                'error_detail' => $e->getMessage(),
            ], 500);
        }
    }

    public function show(string $id)
    {
        $mesa = Mesa::find($id);

        if (!$mesa) {
            return response()->json(['message' => 'Mesa no encontrada'], 404);
        }

        return response()->json($mesa, 200);
    }

    public function update(Request $request, string $id)
    {
        $request->validate([
            'nombremessa' => 'required|string|max:10',
            'cantidadsillas' => 'required|integer|min:1',
            'ubicacionmesa' => 'required|string|max:100',
            'estadogeneral' => 'required|boolean',
        ]);

        $mesa = Mesa::find($id);

        if (!$mesa) {
            return response()->json(['message' => 'Mesa no encontrada'], 404);
        }

        $mesa->update([
            'nombremessa' => $request->nombremessa,
            'cantidadsillas' => $request->cantidadsillas,
            'ubicacionmesa' => $request->ubicacionmesa,
            'estadogeneral' => $request->estadogeneral,
        ]);

        return response()->json(['message' => 'Mesa actualizada correctamente'], 200);
    }

    public function destroy(string $id)
    {
        $mesa = Mesa::find($id);

        if (!$mesa) {
            return response()->json(['message' => 'Mesa no encontrada'], 404);
        }

        $mesa->delete();

        return response()->json(['message' => 'Mesa eliminada correctamente'], 200);
    }
}
