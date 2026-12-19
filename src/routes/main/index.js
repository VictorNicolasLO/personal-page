import React from "react";
import MainSection from "./containers/main-section";
import ExperienceSection from "./containers/experience-section";
import SkillsSection from "./containers/skills-section";
import ContactSection from "./containers/contact-section";
import ThemeToggle from "../../components/theme-toggle";
import ScrollChrome from "../../components/scroll-chrome";
import SiteFooter from "../../components/site-footer";
import { ContactsProvider } from "./providers/contact.provider";

function Main() {
  return (
    <ContactsProvider>
      <ThemeToggle />
      <ScrollChrome />
      <main>
        <MainSection />
        <ExperienceSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </ContactsProvider>
  );
}

export default Main;
