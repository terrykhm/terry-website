import { A, Callout, Code, CodeBlock, Figure, H2, LI, P, Screenshot, Strong, UL } from './prose';
import { ArchitectureDiagram, CredentialLifecycle, SignInSequence } from './AiMeterFigures';

const REPO = 'https://github.com/terrykhm/ai-meter-mac-widget';

export default function AiMeterArticle() {
  return (
    <>
      <Callout title="Disclaimer · personal use only">
        AI Meter reads your Claude plan usage through an <Strong>undocumented, internal claude.ai endpoint</Strong>, using your
        own browser session cookie. This <Strong>may violate Anthropic’s Terms of Service</Strong>. It’s a personal project,{' '}
        <Strong>strictly for personal use</Strong> on your own account, not affiliated with Anthropic, and it can break at any time.
        Never share your session key. Use at your own risk.
      </Callout>

      <P>
        I use Claude all day, and checking how much of my session was left meant opening claude.ai → Settings → Usage. So I built{' '}
        <A href={REPO}>AI Meter</A>, a macOS app and desktop widget that shows your session and weekly usage and when each resets.
        The widget was the easy part. This post is about the part that deserves scrutiny: how it gets, keeps, and uses your
        credentials.
      </P>
      <Screenshot
        src="/writing/ai-meter/widget.png"
        alt="The AI Meter desktop widget showing Claude session usage at 18% and weekly usage at 2%, with reset times."
        caption="The widget on my desktop: current session and weekly usage, with time until each resets."
        maxWidth={560}
      />

      <H2>There’s no official API</H2>
      <P>
        Claude.ai doesn’t publish an API for personal plan usage. The Usage panel calls an internal endpoint,{' '}
        <Code>GET /api/organizations/{'{org}'}/usage</Code>, authenticated by your session cookie. I found it by having Claude in
        Chrome open the panel in a signed-in tab and read the request. So the only way in is to act as your logged-in browser, and
        that means the app needs your session cookie.
      </P>

      <H2>Two processes, one holds the secret</H2>
      <Figure caption="The credential only travels the highlighted path (② to ④), entirely inside the app. The widget only sees a JSON file of percentages." minWidth={640}>
        <ArchitectureDiagram />
      </Figure>
      <P>
        The <Strong>app</Strong> owns sign-in, the Keychain, and every network request. The <Strong>widget</Strong> is sandboxed
        (macOS requires it), never makes a network call, and never touches the Keychain. That split is the core security decision.
      </P>

      <H2>Capturing the session</H2>
      <P>
        The app needs two cookies: <Code>sessionKey</Code> (looks like <Code>sk-ant-sid01-…</Code>) and <Code>lastActiveOrg</Code>,
        which identifies your organization. Sign-in opens claude.ai’s real login page in a <Code>WKWebView</Code>. You sign in on
        Anthropic’s page with email, Google, or SSO. The app never sees your password or one-time code, and injects no JavaScript.
      </P>
      <P>Instead, it watches the web view’s cookie store and reports the session the moment it appears:</P>
      <CodeBlock label="LoginWebView.swift">{`
func cookiesDidChange(in cookieStore: WKHTTPCookieStore) {
    guard !didReport else { return }
    cookieStore.getAllCookies { cookies in
        guard let sessionKey = cookies.first(where: {
            $0.name == "sessionKey" && $0.domain.contains("claude.ai")
        })?.value else { return }            // not logged in yet
        let org = cookies.first(where: { $0.name == "lastActiveOrg" })?.value
        self.didReport = true                // report exactly once
        self.onSessionCookie(sessionKey, org)
    }
}`}</CodeBlock>
      <Figure caption="The sign-in handshake. Highlighted steps carry the credential. The organization lookup only runs if claude.ai didn’t set lastActiveOrg." minWidth={640}>
        <SignInSequence />
      </Figure>
      <P>
        If the embedded page hits a Cloudflare challenge, there’s a fallback: copy the <Code>sessionKey</Code> cookie from your
        browser’s developer tools and paste it in. That’s the one moment you handle the raw credential, so treat it like a password.
      </P>

      <H2>Storing it on this Mac only</H2>
      <P>Both values go into a single Keychain item, with one important attribute:</P>
      <CodeBlock label="KeychainSessionStore.swift">{`
query[kSecAttrAccessible as String] =
    kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly`}</CodeBlock>
      <P>
        It’s unreadable until you’ve unlocked the Mac once after boot, and it never syncs through iCloud Keychain or restores to
        another machine. Only the app’s code can read it. The widget doesn’t link the Keychain code at all.
      </P>

      <H2>Using it as little as possible</H2>
      <P>
        Each refresh sends a plain GET with the two cookies in a <Code>Cookie</Code> header, from an ephemeral URL session that
        persists nothing to disk. It only calls two claude.ai paths, the organization list and usage, and never sends messages or
        reads conversations. Refreshes run every five minutes or when the widget asks. A 30-second rate limit is checked{' '}
        <Strong>before</Strong> the Keychain is read, so a burst of widget renders becomes a single read.
      </P>
      <P>
        If claude.ai answers <Code>401</Code>, the session is dead. The app deletes the Keychain item, wipes the web view’s stored
        data, and clears the cached snapshot so the widget never shows old numbers as live.
      </P>
      <Figure caption="The credential’s whole life: captured once, stored locally, read only when a fetch happens, sent only to claude.ai, destroyed when it stops working." minWidth={600}>
        <CredentialLifecycle />
      </Figure>
      <P>
        The widget gets data without being trusted with any of this. The app writes a small JSON file of percentages that the
        widget reads, and the widget asks for a refresh with a Darwin notification, which carries no payload at all.
      </P>

      <H2>The risks, plainly</H2>
      <UL>
        <LI>
          <Strong>It uses an undocumented endpoint on a timer.</Strong> That’s automated access to a web product, not an offered
          API, and may violate Anthropic’s Terms of Service.
        </LI>
        <LI>
          <Strong>It presents itself as a browser,</Strong> sending a Safari user-agent string.
        </LI>
        <LI>
          <Strong>The session key is a bearer credential.</Strong> Anyone holding it can act as you on claude.ai. AI Meter only
          sends read-only GETs, but that restraint is in my code, not in the token.
        </LI>
        <LI>
          <Strong>It can break at any time,</Strong> with no stability promise on the endpoint.
        </LI>
      </UL>
      <P>
        Keep it to your own account on your own Mac, and sign out from Settings when you’re done, which wipes everything.
      </P>
      <Screenshot
        src="/writing/ai-meter/settings.png"
        alt="AI Meter settings window showing signed-in status, a Sign out button, a refresh interval of 5 minutes, and a note that it uses an unofficial endpoint."
        caption="Settings: one click to sign out, which deletes the Keychain item and all stored web data."
        maxWidth={420}
      />
      <P>
        If
        Anthropic ships an official usage API or a read-only scoped token, I’ll switch to it immediately. The code is on{' '}
        <A href={REPO}>GitHub</A>. Strictly for personal use.
      </P>
    </>
  );
}
