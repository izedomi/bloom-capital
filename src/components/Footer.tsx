import Link from "next/link";
import { contact } from "@/lib/data";
import NotConnectedForm from "./NotConnectedForm";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-main">
        <div style={{ flex: "1 1 320px" }}>
          <div className="footer-title">Get project alerts</div>
          <p style={{ margin: "8px 0 20px" }}>New renewable energy projects and updates, about twice a month.</p>
          <NotConnectedForm
            className="btn-row"
            noteClassName="form-note"
            message="Thanks! Email sign-up isn't connected yet, so nothing was sent."
          >
            <label htmlFor="nl-email" className="sr-only">Email address</label>
            <input id="nl-email" name="email" type="email" required placeholder="you@email.com" className="field-dark" autoComplete="email" />
            <button type="submit" className="btn btn-gold">Subscribe</button>
          </NotConnectedForm>
        </div>
        <div className="footer-cols">
          <div>
            <div className="footer-head">Explore</div>
            <Link href="/invest">Invest</Link>
            <Link href="/business">For businesses</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/faq">FAQ</Link>
          </div>
          <div>
            <div className="footer-head">Legal</div>
            <a href="#privacy">Privacy policy</a>
            <a href="#terms">Terms of service</a>
            <a href="#risk">Risk disclosure</a>
          </div>
          <div>
            <div className="footer-head">Contact</div>
            <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
            <div>{contact.email}</div>
          </div>
        </div>
      </div>
      <div className="wrap footer-base">© 2026 Bloom Capital. Investing involves risk, including loss of capital.</div>
    </footer>
  );
}
