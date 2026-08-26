/**
 * Orbis - Configurações de Autenticação Social (OAuth 2.0 / OpenID Connect)
 * 
 * INSTRUÇÕES DE CONFIGURAÇÃO:
 * 
 * 1. GOOGLE CLOUD CONSOLE:
 *    - Acesse: https://console.cloud.google.com/apis/credentials
 *    - Crie um projeto e configure a "Tela de permissão OAuth" (User Type: Externo, Scopes: email, profile, openid).
 *    - Crie uma credencial do tipo "ID do cliente OAuth" -> "Aplicativo da Web".
 *    - Em "Origens JavaScript autorizadas", adicione seus domínios (ex: http://localhost, http://127.0.0.1:5500, https://seusite.com).
 *    - Cole o "Client ID" no campo `google.clientId` abaixo.
 * 
 * 2. MICROSOFT ENTRA ID (AZURE PORTAL):
 *    - Acesse: https://portal.azure.com/#view/Microsoft_AAD_RegisteredApps/ApplicationsListBlade
 *    - Clique em "Novo Registro" -> Tipos de conta com suporte: "Contas em qualquer diretório organizacional e contas pessoais da Microsoft (ex: Skype, Xbox)".
 *    - Em "URI de Redirecionamento", selecione "SPA" (Single Page Application) e adicione a URL base do site (ex: http://localhost, https://seusite.com).
 *    - Copie o "ID do aplicativo (cliente)" e cole no campo `microsoft.clientId` abaixo.
 * 
 * NOTA DE SEGURANÇA:
 * Por se tratar de autenticação em Single-Page Application (SPA) usando OAuth 2.0 com PKCE
 * e Google Identity Services, NUNCA insira Client Secrets neste arquivo.
 */

window.ORBIS_AUTH_CONFIG = {
    // Supabase Auth: a chave publishable pode ficar no front-end; nunca use a service_role aqui.
    supabase: {
        url: "https://pddxxcjmikrktrdwstef.supabase.co",
        publishableKey: "sb_publishable_kEa_uNyCuQJV6bIMQsO7-A_lxirg7VY"
    },
    // Configurações do Google Identity Services
    google: {
        // Substitua pelo seu Google Client ID real
        clientId: "SEU_GOOGLE_CLIENT_ID.apps.googleusercontent.com",
        // Habilita prompt de seleção automática One Tap (opcional)
        autoSelect: false
    },

    // Configurações do Microsoft Identity Platform (MSAL.js)
    microsoft: {
        // Substitua pelo seu Microsoft Application (Client) ID real
        clientId: "SEU_MICROSOFT_CLIENT_ID",
        // "common" permite tanto contas pessoais (@outlook, @hotmail) quanto corporativas/educacionais
        tenantId: "common",
        // Redirecionamento seguro
        redirectUri: window.location.origin + window.location.pathname,
        // Escopos padrão do Microsoft Graph
        scopes: ["user.read", "openid", "profile", "email"]
    }
};

if (window.supabase && window.ORBIS_AUTH_CONFIG.supabase) {
    const { url, publishableKey } = window.ORBIS_AUTH_CONFIG.supabase;
    window.orbisSupabase = window.supabase.createClient(url, publishableKey);
}
