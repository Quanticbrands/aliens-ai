"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export type Contacto = {
  id: string | number;
  hubspot_id?: string;
  nombre?: string;
  apellidos?: string;
  correo?: string;
  telefono?: string;
  estado_lead?: string;
  etapa_ciclo_vida?: string;
  rango_inversion?: string;
  propietario_contacto?: string;
  fuente_registro?: string;
  fecha_creacion?: string;
  fecha_ultima_interaccion?: string;
  num_actividades_ventas?: number | string;
  num_visualizaciones_pagina?: number | string;
  ciudad_ip?: string;
  pais_ip?: string;
  [key: string]: unknown;
};

export function getNombreCompleto(c: Contacto): string {
  const nombre = c.nombre?.trim() ?? "";
  const apellidos = c.apellidos?.trim() ?? "";
  return [nombre, apellidos].filter(Boolean).join(" ") || c.correo || "Sin nombre";
}

export function getEstado(c: Contacto): string {
  return c.estado_lead?.trim() || c.etapa_ciclo_vida?.trim() || "Nuevo";
}

// Estados reales de tu CRM → color
export function getEstadoColor(estado: string): string {
  const e = estado.toLowerCase();
  if (e.includes("reservo") || e.includes("reserva")) return "#059669";       // verde
  if (e.includes("propuesta")) return "#7c3aed";                              // púrpura
  if (e.includes("caliente") || e.includes("hot")) return "#f59e0b";         // naranja
  if (e.includes("contactado")) return "#3b82f6";                             // azul
  if (e.includes("negoci")) return "#a855f7";                                 // violeta
  if (e.includes("cliente")) return "#059669";                                // verde
  if (e.includes("perdido") || e.includes("descartado")) return "#6b7280";   // gris
  return "#6b7280";
}

export function calcularScore(c: Contacto): number {
  let score = 40;
  const actividades = parseFloat(String(c.num_actividades_ventas ?? 0));
  const vistas = parseFloat(String(c.num_visualizaciones_pagina ?? 0));

  score += Math.min(actividades * 8, 35);
  score += Math.min(vistas * 2, 15);

  const estado = (c.estado_lead ?? "").toLowerCase();
  if (estado.includes("reservo") || estado.includes("cliente")) score += 15;
  else if (estado.includes("propuesta")) score += 10;
  else if (estado.includes("contactado")) score += 5;

  if (c.fecha_ultima_interaccion) {
    const dias = Math.floor(
      (Date.now() - new Date(c.fecha_ultima_interaccion).getTime()) / (1000 * 60 * 60 * 24)
    );
    if (dias < 3) score += 10;
    else if (dias < 7) score += 5;
  }

  return Math.min(Math.round(score), 99);
}

export function useContactos() {
  const [contactos, setContactos] = useState<Contacto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchContactos() {
      setLoading(true);
      setError(null);

      const { data, error } = await supabase
        .from("contactos")
        .select(`
          id, hubspot_id, nombre, apellidos, correo, telefono,
          estado_lead, etapa_ciclo_vida, rango_inversion,
          propietario_contacto, fuente_registro, fecha_creacion,
          fecha_ultima_interaccion, num_actividades_ventas,
          num_visualizaciones_pagina, ciudad_ip, pais_ip
        `)
        .order("fecha_ultima_interaccion", { ascending: false, nullsFirst: false })
        .limit(50);

      if (error) {
        setError(error.message);
      } else {
        setContactos(data ?? []);
      }

      setLoading(false);
    }

    fetchContactos();
  }, []);

  return { contactos, loading, error };
}
