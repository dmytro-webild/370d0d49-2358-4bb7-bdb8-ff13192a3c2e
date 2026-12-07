import { Outlet } from "react-router-dom";
import NavbarBoxLinks from "@/components/navbars/NavbarBoxLinks";
import FooterLimeWordmark from "@/components/sections/footer/FooterLimeWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="default" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarBoxLinks
          brand="JIN MARINE SYSTEMS"
          navItems={[
            {
              name: "Products",
              href: "#gallery"
            },
            {
              name: "Applications",
              href: "#metrics"
            },
            {
              name: "About",
              href: "#about"
            },
            {
              name: "EN / KR",
              href: "#hero"
            }
          ]}
          primaryButton={{
            text: "Request a Quote",
            href: "#contact"
          }}
          introDelay={1.7}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="default" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterLimeWordmark
          description="Send us your parts list, IMO number, or upload a nameplate photo and technical drawing to identify unlisted marine components."
          primaryButton={{
            text: "Request a Quote",
            href: "#contact"
          }}
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Home",
                  href: "#hero"
                },
                {
                  text: "Pump Breakdown",
                  href: "#services"
                },
                {
                  text: "Parts Catalog",
                  href: "#gallery"
                },
                {
                  text: "Applications",
                  href: "#metrics"
                },
                {
                  text: "About Us",
                  href: "#about"
                },
                {
                  text: "Client Proof",
                  href: "#testimonial"
                },
                {
                  text: "Request Quote",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Support",
              links: [
                {
                  text: "Identify a Part",
                  href: "#contact"
                },
                {
                  text: "RFQ Helpdesk",
                  href: "#contact"
                },
                {
                  text: "Global Logistics",
                  href: "#about"
                }
              ]
            }
          ]}
          wordmark="JIN MARINE"
          city="Busan"
          timeZone="Asia/Seoul"
          copyright="© 2026 JIN MARINE SYSTEMS. All rights reserved."
        />
      </footer>
    </div>
  );
}
