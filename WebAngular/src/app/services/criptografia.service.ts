import { Injectable } from "@angular/core";
import { environment } from "../../environments/environment";

@Injectable({
    providedIn: 'root'
})
export class CriptografiaService {

    private readonly chave = crypto.subtle.importKey(
        'raw',
        Uint8Array.from(atob(environment.secretKey), c => c.charCodeAt(0)),
        'AES-GCM',
        false,
        ['encrypt', 'decrypt'],
    );

    async encrypt(valor: unknown): Promise<string> {
        const json = JSON.stringify(valor);

        if (json === undefined) {
            throw new Error('O valor precisa ser serializável em JSON.');
        }

        const iv = crypto.getRandomValues(new Uint8Array(12));
        const dados = await crypto.subtle.encrypt(
            { name: 'AES-GCM', iv },
            await this.chave,
            new TextEncoder().encode(json),
        );

        const bytes = new Uint8Array(iv.length + dados.byteLength);
        bytes.set(iv);
        bytes.set(new Uint8Array(dados), iv.length);

        return btoa(Array.from(bytes, byte => String.fromCharCode(byte)).join(''));
    }

    async decrypt<T>(texto: string): Promise<T> {
        const bytes = Uint8Array.from(atob(texto), c => c.charCodeAt(0));

        const dados = await crypto.subtle.decrypt(
            { name: 'AES-GCM', iv: bytes.slice(0, 12) },
            await this.chave,
            bytes.slice(12),
        );

        return JSON.parse(new TextDecoder().decode(dados)) as T;
    }

}