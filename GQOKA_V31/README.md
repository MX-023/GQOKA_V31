# GQOKA_V31

Next.js 15 + Supabase + Météo + Profil + Garde-robe.

## Démarrage
```bash
pnpm i   # ou npm i / yarn
cp .env.example .env.local
pnpm dev
```

Renseigne `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

## Supabase
- Crée un bucket Storage nommé `wardrobe` (public).
- RLS: active et ajoute la politique suivante pour `storage.objects`:

```sql
-- Lecture publique des fichiers du bucket wardrobe
create policy "public read wardrobe"
on storage.objects for select
to public
using ( bucket_id = 'wardrobe' );

-- Upload réservé aux utilisateurs connectés dans leur dossier user_id/*
create policy "user upload wardrobe"
on storage.objects for insert
to authenticated
with check ( bucket_id = 'wardrobe' and (storage.foldername(name)) = auth.uid()::text );

-- Liste des fichiers du dossier personnel
create policy "user list wardrobe"
on storage.objects for select
to authenticated
using ( bucket_id = 'wardrobe' and (storage.foldername(name)) = auth.uid()::text );
```

Si `storage.foldername` n'est pas dispo, remplace par `split_part(name,'/',1) = auth.uid()::text`.

## Pages
- **Home**: logo centré. Aucun bouton. Aucun widget météo. Slogan bas.
- **Profil**: logo et titre centrés. Connexion par lien magique email.
- **Garde‑robe**: météo géolocalisée Open‑Meteo. Icône appareil photo + bouton bibliothèque. Upload vers `wardrobe/userId/*`. Grille d'images.

## Déploiement Vercel
- Import Git, ajouter variables env.
- Activer région proche de l’Europe si possible.
