import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { TOKEN_KEY, USER_EMAIL_KEY, USER_ID_KEY, USER_ROLE_KEY, USER_NAME_KEY } from '../../shared/constants';
import { environment } from 'src/environments/environment.development';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private currentUserDisplayName = signal<string>(localStorage.getItem(USER_NAME_KEY) || '');

    constructor(private http: HttpClient) {}

    createUser(formData: any) {
        formData.role = formData.role || 'User';
        return this.http.post(environment.apiBaseUrl + '/api/identityuser/signup', formData);
    }

    signin(formData: any) {
        return this.http.post(environment.apiBaseUrl + '/api/identityuser/signin', formData);
    }

    ssoLogin(token: string) {
        return this.http.post<any>(environment.apiBaseUrl + '/api/identityuser/sso-login', { token });
    }

    isLoggedIn(): boolean {
        const token = this.getToken();
        if (!token) return false;
        try {
            const parts = token.split('.');
            if (parts.length !== 3) {
                return false;
            }
            const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
            const padLength = (4 - (base64.length % 4)) % 4;
            const paddedBase64 = base64 + '='.repeat(padLength);
            const json = decodeURIComponent(
                atob(paddedBase64)
                    .split('')
                    .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                    .join('')
            );
            const payload = JSON.parse(json);
            if (payload.exp && Date.now() >= payload.exp * 1000) {
                this.deleteToken();
                return false;
            }
            return true;
        } catch {
            return true;
        }
    }

    saveToken(token: string) {
        localStorage.setItem(TOKEN_KEY, token);
    }

    saveUserInfo(email: string, userId: string, role: string, name: string) {
        const previousUserId = localStorage.getItem(USER_ID_KEY) || '';
        if (previousUserId && previousUserId !== userId) {
            this.clearCompanySessionCaches(userId);
        }
        // Always purge legacy unscoped key so shared browsers never leak submission IDs across companies
        try {
            localStorage.removeItem('dfar_submitted_requests');
        } catch {}

        localStorage.setItem(USER_EMAIL_KEY, email);
        localStorage.setItem(USER_ID_KEY, userId);
        localStorage.setItem(USER_ROLE_KEY, role);
        localStorage.setItem(USER_NAME_KEY, name);
        this.currentUserDisplayName.set(name);
    }

    updateUserName(name: string) {
        localStorage.setItem(USER_NAME_KEY, name);
        this.currentUserDisplayName.set(name);
    }

    getToken() {
        return localStorage.getItem(TOKEN_KEY);
    }

    getUserEmail(): string {
        return localStorage.getItem(USER_EMAIL_KEY) || '';
    }

    getUserId(): string {
        const stored = localStorage.getItem(USER_ID_KEY);
        if (stored) return stored;

        const token = this.getToken();
        if (!token) return '';
        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            return payload.UserId || payload.UserID || payload.nameid || payload.sub || '';
        } catch {
            return '';
        }
    }

    getSubmittedRequestsStorageKey(): string | null {
        const uid = this.getUserId().trim();
        return uid ? `dfar_submitted_requests_${uid}` : null;
    }

    clearCompanySessionCaches(keepUserId?: string) {
        try {
            localStorage.removeItem('dfar_submitted_requests');
            const keepKey = keepUserId ? `dfar_submitted_requests_${keepUserId}` : null;
            const keysToRemove: string[] = [];
            for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                if (k && k.startsWith('dfar_submitted_requests_') && k !== keepKey) {
                    keysToRemove.push(k);
                }
            }
            keysToRemove.forEach((k) => localStorage.removeItem(k));
        } catch {}
    }

    getUserRole(): string {
        const role = localStorage.getItem(USER_ROLE_KEY);
        if (role) return role;
        
        // Fallback to token parsing if role not in localStorage
        const token = this.getToken();
        if (!token) return '';

        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            const rawRole = payload.role;
            if (Array.isArray(rawRole)) {
                return String(rawRole[0] || '');
            }
            return String(rawRole || '');
        } catch (error) {
            return '';
        }
    }

    getUserName(): string {
        return this.currentUserDisplayName();
    }

    deleteToken() {
        this.clearCompanySessionCaches();
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_EMAIL_KEY);
        localStorage.removeItem(USER_ID_KEY);
        localStorage.removeItem(USER_ROLE_KEY);
        localStorage.removeItem(USER_NAME_KEY);
        this.currentUserDisplayName.set('');
    }

}
