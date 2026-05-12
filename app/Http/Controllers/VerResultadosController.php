<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\torneo;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class VerResultadosController extends Controller
{
    public function index(Request $request)
    {
        $request->validate([
            'torneo_id' => 'required|integer|exists:torneo,id',
        ]);
    
        $torneo_id = $request->input('torneo_id');
    
        $torneo = torneo::where('id', $torneo_id)
            ->select('torneo.nombreTorneo','torneo.cantidadGrupos','torneo.cantidadEquiposParticipantes',
            'torneo.imgBannerSuperior',
            'torneo.imgBannerInferiorIz',
            'torneo.imgBannerInferiorDe',
            'torneo.fechaInicio',
            'torneo.fechaFin',
            'torneo.caracteristicas',
            'torneo.ApoyoPrincipal',
            'torneo.Aval',)
            ->get();
          
        $premiacion = DB::table('resultados as r')
            ->join('torneo as t', 'r.fk_torneo', '=', 't.id')
            ->where('t.id', $torneo_id)
            ->select('r.categoria', 'r.resultado')
            ->orderby('r.id')
            ->get();
        //dd($premiacion);
    
$resultados = DB::table('resultados_partidos as rs')
    ->join('jugadores as j', 'rs.fk_jugador_id', '=', 'j.id')
    ->join('equipos as e', 'j.fk_equipo', '=', 'e.id')
    ->join('resultado_sorteos as rso', 'e.id', '=', 'rso.fk_equipo')
    ->join('torneo as t', 'rso.fk_torneo', '=', 't.id')
    ->where('t.id', $torneo_id)
    ->select(
        DB::raw('COUNT(DISTINCT rs.fk_programaciones_faces_id) as PJ'),
        'e.nombreEquipo','e.escudoEquipo',
        DB::raw('(
            SELECT COUNT(*) 
            FROM (
                SELECT rp.fk_programaciones_faces_id, j.fk_equipo, SUM(rp.goles) as goles_equipo
                FROM resultados_partidos rp 
                JOIN jugadores j ON rp.fk_jugador_id = j.id 
                GROUP BY rp.fk_programaciones_faces_id, j.fk_equipo
            ) as sub
            WHERE sub.fk_equipo = e.id
              AND sub.goles_equipo >
                  (
                    SELECT SUM(rp2.goles)
                    FROM resultados_partidos rp2
                    JOIN jugadores j2 ON rp2.fk_jugador_id = j2.id
                    WHERE rp2.fk_programaciones_faces_id = sub.fk_programaciones_faces_id
                      AND j2.fk_equipo != e.id
                  )
        ) as PG'),
        DB::raw('(
            SELECT COUNT(*) 
            FROM (
                SELECT rp.fk_programaciones_faces_id, j.fk_equipo, SUM(rp.goles) as goles_equipo
                FROM resultados_partidos rp 
                JOIN jugadores j ON rp.fk_jugador_id = j.id 
                GROUP BY rp.fk_programaciones_faces_id, j.fk_equipo
            ) as sub
            WHERE sub.fk_equipo = e.id
              AND sub.goles_equipo =
                  (
                    SELECT SUM(rp2.goles)
                    FROM resultados_partidos rp2
                    JOIN jugadores j2 ON rp2.fk_jugador_id = j2.id
                    WHERE rp2.fk_programaciones_faces_id = sub.fk_programaciones_faces_id
                      AND j2.fk_equipo != e.id
                  )
        ) as PE'),
        DB::raw('(
            SELECT COUNT(*) 
            FROM (
                SELECT rp.fk_programaciones_faces_id, j.fk_equipo, SUM(rp.goles) as goles_equipo
                FROM resultados_partidos rp 
                JOIN jugadores j ON rp.fk_jugador_id = j.id 
                GROUP BY rp.fk_programaciones_faces_id, j.fk_equipo
            ) as sub
            WHERE sub.fk_equipo = e.id
              AND sub.goles_equipo <
                  (
                    SELECT SUM(rp2.goles)
                    FROM resultados_partidos rp2
                    JOIN jugadores j2 ON rp2.fk_jugador_id = j2.id
                    WHERE rp2.fk_programaciones_faces_id = sub.fk_programaciones_faces_id
                      AND j2.fk_equipo != e.id
                  )
        ) as PP'),
        DB::raw('COALESCE(SUM(rs.goles), 0) as GF'),
        DB::raw('(
            SELECT SUM(rp.goles)
            FROM resultados_partidos rp
            JOIN jugadores j ON rp.fk_jugador_id = j.id
            WHERE j.fk_equipo != e.id
              AND rp.fk_programaciones_faces_id IN (
                  SELECT DISTINCT rs2.fk_programaciones_faces_id
                  FROM resultados_partidos rs2
                  JOIN jugadores j2 ON rs2.fk_jugador_id = j2.id
                  WHERE j2.fk_equipo = e.id
              )
        ) as GC'),
        DB::raw('COALESCE(SUM(rs.goles),0) - (
            SELECT SUM(rp.goles)
            FROM resultados_partidos rp
            JOIN jugadores j ON rp.fk_jugador_id = j.id
            WHERE j.fk_equipo != e.id
              AND rp.fk_programaciones_faces_id IN (
                  SELECT DISTINCT rs2.fk_programaciones_faces_id
                  FROM resultados_partidos rs2
                  JOIN jugadores j2 ON rs2.fk_jugador_id = j2.id
                  WHERE j2.fk_equipo = e.id
              )
        ) as DG'),
        DB::raw('COALESCE(SUM(rs.tarjetas_amarillas), 0) as TA'),
        DB::raw('COALESCE(SUM(rs.tarjetas_rojas), 0) as TR'),
        DB::raw('COALESCE(SUM(rs.tarjetas_amarillas)*5, 0) + COALESCE(SUM(rs.tarjetas_rojas)*10, 0) as JL'),
        DB::raw('(
            3 * (
                SELECT COUNT(*) 
                FROM (
                    SELECT rp.fk_programaciones_faces_id, j.fk_equipo, SUM(rp.goles) as goles_equipo
                    FROM resultados_partidos rp 
                    JOIN jugadores j ON rp.fk_jugador_id = j.id 
                    GROUP BY rp.fk_programaciones_faces_id, j.fk_equipo
                ) as sub
                WHERE sub.fk_equipo = e.id
                  AND sub.goles_equipo >
                      (
                        SELECT SUM(rp2.goles)
                        FROM resultados_partidos rp2
                        JOIN jugadores j2 ON rp2.fk_jugador_id = j2.id
                        WHERE rp2.fk_programaciones_faces_id = sub.fk_programaciones_faces_id
                          AND j2.fk_equipo != e.id
                      )
            )
            + 1 * (
                SELECT COUNT(*) 
                FROM (
                    SELECT rp.fk_programaciones_faces_id, j.fk_equipo, SUM(rp.goles) as goles_equipo
                    FROM resultados_partidos rp 
                    JOIN jugadores j ON rp.fk_jugador_id = j.id 
                    GROUP BY rp.fk_programaciones_faces_id, j.fk_equipo
                ) as sub
                WHERE sub.fk_equipo = e.id
                  AND sub.goles_equipo =
                      (
                        SELECT SUM(rp2.goles)
                        FROM resultados_partidos rp2
                        JOIN jugadores j2 ON rp2.fk_jugador_id = j2.id
                        WHERE rp2.fk_programaciones_faces_id = sub.fk_programaciones_faces_id
                          AND j2.fk_equipo != e.id
                      )
            )
        ) as Pts')
    )
    ->groupBy('e.id','e.nombreEquipo','e.escudoEquipo')
    ->orderBy('Pts', 'desc')
    ->orderBy('DG', 'desc')
    ->orderBy('GF', 'desc')
    ->orderBy('JL', 'asc')
    ->orderBy('e.nombreEquipo', 'asc')
    ->get();


/**
         * NUEVA LÓGICA MEJORADA PARA GOLEADORES (SIN HORA)
         * - Totales por jugador (SUM(rs.goles))
         * - MIN/MAX fecha del partido (pf.FechaPartido)
         * - detalle por partido (goles por partido) agrupado por jugador
         */

        // Totales + primeras/ultimas fechas + partidos_con_goles
// Totales + primeras/ultimas fechas + partidos_con_goles
$resultadosGolesTotales = DB::table('resultados_partidos as rs')
    ->join('jugadores as j', 'rs.fk_jugador_id', '=', 'j.id')
    ->join('equipos as e', 'j.fk_equipo', '=', 'e.id')
    ->join('programaciones_faces as pf', 'rs.fk_programaciones_faces_id', '=', 'pf.id')
    ->join('resultado_sorteos as rso', 'e.id', '=', 'rso.fk_equipo')
    ->join('torneo as t', 'rso.fk_torneo', '=', 't.id')
    ->where('t.id', $torneo_id)
    ->select(
        'j.id as jugador_id',
        'j.nombreCompleto',
        'e.nombreEquipo',
        DB::raw('SUM(COALESCE(rs.goles, 0)) as goles'),
        DB::raw('MIN(pf.FechaPartido) as primera_fecha'),
        DB::raw('MAX(pf.FechaPartido) as ultima_fecha'),
        DB::raw('COUNT(DISTINCT pf.id) as partidos_con_goles')
    )
    ->groupBy('j.id', 'j.nombreCompleto', 'e.nombreEquipo')
    // asegurar que la suma sea > 0 (evita NULL/0)
    ->havingRaw('COALESCE(SUM(COALESCE(rs.goles,0)), 0) > 0')
    ->orderBy('goles', 'desc')
    ->get();

// Si no hay goleadores, mantenemos la colección vacía
if ($resultadosGolesTotales->isEmpty()) {
    $resultadosGoles = collect([]);
} else {
    // Obtener detalle por partido (solo fecha, sin hora)
    $jugadorIds = $resultadosGolesTotales->pluck('jugador_id')->toArray();

    $partidosPorJugador = DB::table('resultados_partidos as rs')
        ->join('programaciones_faces as pf', 'rs.fk_programaciones_faces_id', '=', 'pf.id')
        ->join('jugadores as j', 'rs.fk_jugador_id', '=', 'j.id')
        ->join('equipos as e', 'j.fk_equipo', '=', 'e.id')
        ->join('resultado_sorteos as rso', 'e.id', '=', 'rso.fk_equipo')
        ->join('torneo as t', 'rso.fk_torneo', '=', 't.id')
        ->whereIn('j.id', $jugadorIds)
        ->where('t.id', $torneo_id)
        ->select(
            'j.id as jugador_id',
            'pf.id as partido_id',
            'pf.FechaPartido',
            DB::raw('SUM(COALESCE(rs.goles,0)) as goles_en_partido'),
            'pf.fk_lugarPartido',
            'rs.observaciones'
        )
        ->groupBy('j.id', 'pf.id', 'pf.FechaPartido', 'pf.fk_lugarPartido', 'rs.observaciones')
        // asegurar que en el detalle solo queden partidos con goles > 0
        ->havingRaw('SUM(COALESCE(rs.goles,0)) > 0')
        ->orderBy('pf.FechaPartido', 'asc')
        ->get()
        ->groupBy('jugador_id');

    // Fusionar detalles con totales
    $resultadosGoles = $resultadosGolesTotales->map(function ($row) use ($partidosPorJugador) {
        $detalles = $partidosPorJugador->get($row->jugador_id, collect());
        $row->partidos = $detalles->map(function ($p) {
            return [
                'partido_id' => $p->partido_id,
                'FechaPartido' => $p->FechaPartido,
                'goles_en_partido' => intval($p->goles_en_partido),
                'fk_lugarPartido' => $p->fk_lugarPartido,
                'observaciones' => $p->observaciones,
            ];
        })->values();
        $row->goles = intval($row->goles);
        $row->partidos_con_goles = intval($row->partidos_con_goles);
        return $row;
    })
    // filtro adicional en PHP para garantizar que no haya jugadores con 0 (defensa extra)
    ->filter(function($r) {
        return isset($r->goles) && intval($r->goles) > 0;
    })->values();
}


        /** ================================
         *  5. Juego Limpio con Suspensiones
         *  ================================ */
/**
         * TABLA JUEGO LIMPIO - DETECCIÓN DE SUSPENSIONES
         */
  /**
         * Consulta para juego limpio con tarjetas
         * - Incluimos equipo, jugador, fecha y tarjetas
         * - Ordenado primero por fecha DESC (reciente primero)
         */
        $tablaJuegoLimpioRaw = DB::table('resultados_partidos as rs')
            ->join('programaciones_faces as pf', 'rs.fk_programaciones_faces_id', '=', 'pf.id')
            ->join('jugadores as j', 'rs.fk_jugador_id', '=', 'j.id')
            ->join('equipos as e', 'j.fk_equipo', '=', 'e.id')
            ->join('resultado_sorteos as rso', 'e.id', '=', 'rso.fk_equipo')
            ->join('torneo as t', 'rso.fk_torneo', '=', 't.id')
            ->where('t.id', $torneo_id)
            ->select(
                'j.id as jugador_id',
                'j.nombreCompleto as jugadorNombre',
                'e.id as equipo_id',
                'e.nombreEquipo',
                'pf.FechaPartido',
                DB::raw('rs.tarjetas_amarillas'),
                DB::raw('rs.tarjetas_rojas')
            )
            ->where(function ($query) {
                $query->where('rs.tarjetas_amarillas', '>', 0)
                      ->orWhere('rs.tarjetas_rojas', '>', 0);
            })
            ->orderBy('pf.FechaPartido', 'desc') // Más reciente primero
            ->orderBy('e.nombreEquipo', 'asc')
            ->orderBy('j.nombreCompleto', 'asc')
            ->get();

        /**
         * Estructura agrupada:
         * [
         *   '2025-09-15' => [
         *       [jugador y datos],
         *       [jugador y datos]
         *   ],
         *   '2025-09-10' => [...]
         * ]
         */
        $tablaAgrupada = [];
        foreach ($tablaJuegoLimpioRaw as $partido) {
            $fecha = $partido->FechaPartido;

            // Agrupamos por fecha
            if (!isset($tablaAgrupada[$fecha])) {
                $tablaAgrupada[$fecha] = [];
            }

            $tablaAgrupada[$fecha][] = $partido;
        }

        /**
         * Lógica para aplicar suspensiones
         */
        $suspensiones = [];
        foreach ($tablaAgrupada as $fecha => $partidos) {
            foreach ($partidos as $partido) {
                $jugadorId = $partido->jugador_id;

                // Inicializamos si el jugador no existe aún
                if (!isset($suspensiones[$jugadorId])) {
                    $suspensiones[$jugadorId] = [
                        'amarillas' => 0,
                        'suspendido' => false
                    ];
                }

                // Reseteamos por partido
                $partido->suspendido = false;
                $partido->motivo = null;

                // 1. Roja directa
                if ($partido->tarjetas_rojas > 0) {
                    $partido->suspendido = true;
                    $partido->motivo = 'Roja directa';
                    $suspensiones[$jugadorId]['amarillas'] = 0; // Reinicia
                    continue;
                }

                // 2. Dos amarillas en el mismo partido
                if ($partido->tarjetas_amarillas >= 2) {
                    $partido->suspendido = true;
                    $partido->motivo = 'Dos amarillas en el mismo partido';
                    $suspensiones[$jugadorId]['amarillas'] = 0; // Reinicia
                    continue;
                }

                // 3. Dos amarillas acumuladas en partidos distintos
                $suspensiones[$jugadorId]['amarillas'] += $partido->tarjetas_amarillas;

                if ($suspensiones[$jugadorId]['amarillas'] >= 2) {
                    $partido->suspendido = true;
                    $partido->motivo = 'Dos amarillas acumuladas en partidos diferentes';
                    $suspensiones[$jugadorId]['amarillas'] = 0; // Reinicia
                }
            }
        }

            $observaciones = DB::table('resultados_partidos as rs')
            ->join('programaciones_faces as pf', 'rs.fk_programaciones_faces_id', '=', 'pf.id')
            ->join('jugadores as j', 'rs.fk_jugador_id', '=', 'j.id')
            ->join('equipos as e', 'j.fk_equipo', '=', 'e.id')
            ->join('resultado_sorteos as rso', 'e.id', '=', 'rso.fk_equipo')
            ->join('torneo as t', 'rso.fk_torneo', '=', 't.id')
            ->where('t.id', $torneo_id)
            ->select(
           
            'e.nombreEquipo',
            'pf.fechaPartido',
            'rs.observaciones' 
            )
            ->groupBy(
            'e.nombreEquipo',
            'pf.fechaPartido',
            'rs.observaciones'
            )
            ->havingRaw('rs.observaciones IS NOT NULL')
            ->orderBy('pf.fechaPartido', 'desc')
            ->get();


    
        //dd($tablaJuegoLimpio);
        return Inertia::render('VerResultados/Index', [
            'torneo' => $torneo,
            'resultados' => $resultados,
            'resultadosGoles' => $resultadosGoles,
            'tablaJuegoLimpio' => $tablaAgrupada,
            'premiacion' => $premiacion,
            'observaciones' => $observaciones
        ]);
    }
    
 
    
    
    
    
    
    
    
    
    
    
    
    


    

    
}
