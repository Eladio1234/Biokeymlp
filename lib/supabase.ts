import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { KeystrokeSamplePayload } from '@/types/keystroke';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

let supabaseInstance: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient {
  if (!supabaseUrl || !supabaseAnonKey) {
    console.warn(
      '[Supabase] Faltan variables de entorno NEXT_PUBLIC_SUPABASE_URL o NEXT_PUBLIC_SUPABASE_ANON_KEY.'
    );
  }

  if (!supabaseInstance) {
    supabaseInstance = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: false,
      },
    });
  }

  return supabaseInstance;
}

/**
 * Inserta una muestra de tecleo limpia en la tabla public.keystroke_samples.
 * 
 * REGLA CRÍTICA RLS:
 * La tabla únicamente tiene política INSERT para el rol anon.
 * NO encadenar jamás .select() al final, ya que dispararía error 401/42501 (Permission Denied).
 */
export async function insertKeystrokeSample(payload: KeystrokeSamplePayload): Promise<{ success: boolean; error?: string }> {
  try {
    if (!supabaseUrl || !supabaseAnonKey) {
      return {
        success: false,
        error: 'Las credenciales de Supabase no están configuradas en el archivo .env.local.',
      };
    }

    const client = getSupabaseClient();
    
    // Inserción directa sin .select()
    const { error } = await client
      .from('keystroke_samples')
      .insert(payload);

    if (error) {
      console.error('[Supabase Insert Error]:', error);
      return {
        success: false,
        error: error.message || 'Error al guardar la muestra en la base de datos.',
      };
    }

    return { success: true };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error inesperado de red al contactar Supabase.';
    console.error('[Supabase Unexpected Error]:', err);
    return { success: false, error: message };
  }
}
