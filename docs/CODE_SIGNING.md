# Code signing — removing the install warnings for good

The build pipeline (`.github/workflows/build.yml`) already does everything that can be done
without a certificate. The warnings only go away completely once releases are **signed**. Both
steps below are switched on by adding repository secrets — no workflow edits needed.

## Windows — free for open source (SignPath Foundation)

1. Apply at <https://signpath.org/apply> (free for OSI-licensed open-source projects; Kisukisu is MIT).
   Requirements include: public repository, release built by CI from that repository, a published
   code-signing policy (this file), and MFA on maintainer accounts.
2. In SignPath, create project `kisukisu` with two artifact configurations:
   * `app-folder` — signs `Kisukisu.exe` inside the uploaded folder
   * `installer` — signs `Kisukisu-*-Setup.exe`
   and a signing policy `release-signing`.
3. In GitHub → Settings → Secrets and variables → Actions add
   * secret `SIGNPATH_API_TOKEN`
   * variables `SIGNPATH_ORGANIZATION_ID` and `SIGNPATH_PROJECT_SLUG`
4. Push a tag (`git tag v1.1.0 && git push origin v1.1.0`). The workflow signs the app, builds the
   installer from the signed app, then signs the installer.

Paid alternatives: Azure Trusted Signing (monthly fee) or an OV/EV certificate from a CA.

## macOS — Apple Developer Program

Apple only accepts its own certificates (Developer Program, yearly fee). With an account:

1. Create a **Developer ID Application** certificate, export it as `.p12`.
2. Add secrets: `MACOS_CERT_P12_BASE64` (`base64 -i cert.p12`), `MACOS_CERT_PASSWORD`,
   `MACOS_CODESIGN_IDENTITY` (e.g. `Developer ID Application: Kishore M (TEAMID)`),
   `APPLE_ID`, `APPLE_TEAM_ID`, `APPLE_APP_PASSWORD` (app-specific password).
3. The workflow then signs with the hardened runtime, notarises and staples the `.dmg`, and the
   app opens on every Mac without any prompt.

Without these secrets the app is ad-hoc signed, which Apple Silicon requires to run at all, and
users follow the one-time "Open Anyway" step in [INSTALL.md](INSTALL.md).

## Linux

AppImages are not signed by any central authority; `SHA256SUMS.txt` is published with every release.

## Code signing policy

* Only binaries built by GitHub Actions from this public repository are submitted for signing.
* Committers & reviewers: [members of the repository](https://github.com/MKishoreDev/kisukisu/graphs/contributors).
  Approver: Kishore M (@MKishoreDev).
* Every signing request is approved manually by the approver.
* Privacy: Kisukisu makes no network connections and collects no data (see README → Privacy).
* When signing is active, Windows releases state: *Free code signing provided by
  [SignPath.io](https://signpath.io), certificate by [SignPath Foundation](https://signpath.org).*
