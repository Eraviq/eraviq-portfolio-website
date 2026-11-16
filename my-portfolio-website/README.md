# React + Vite

## ERAVIQ portfolio admin

The public portfolio reads project records from the existing Firestore database. The `/admin` area uses Firebase Authentication and Firestore to create and manage those same records. Public project queries only return records whose `status` is exactly `published`.

### Configure the existing Firebase app

1. Copy `.env.example` to `.env.local` and fill in the Web App values from the Firebase project you already created. Do not commit `.env.local`.
2. Enable Email/Password sign-in in Firebase Authentication and create the admin account there.
3. In Firestore, create `admins/{that-user-uid}` with `{ "email": "admin@example.com", "role": "admin" }`. Use the Firebase Authentication user's UID as the document ID. Admin records cannot be changed from the client. Existing `{ "enabled": true }` records without a role remain supported.
4. Deploy `firestore.rules` and `firestore.indexes.json` to that existing Firebase project.
5. Configure a Cloudinary unsigned upload preset restricted to the required image/video formats, file sizes, and the `eraviq/projects` folder. Add its cloud name and preset to `.env.local`. Never put Cloudinary API secrets in client environment variables.
6. Create or migrate projects in `/admin`. Set each record's status to `published` to make it visible on the public site; drafts remain admin-only.

`/admin` is protected by both the React session guard and Firestore Security Rules. Public reads are limited to published projects. Uploaded files live in Cloudinary; deleting a Firestore project does not delete its Cloudinary files, so remove those assets separately from the Cloudinary console.

Environment changes require restarting the Vite development server.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
