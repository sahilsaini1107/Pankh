"use client";

import { useState } from "react";
import { Navigation } from "@/components/pankh/navigation";
import { Work } from "@/components/pankh/work";
import { Hero } from "@/components/pankh/hero";
import { Services } from "@/components/pankh/services";
import { Industries } from "@/components/pankh/industries";
import { Process } from "@/components/pankh/process";
import { Programs } from "@/components/pankh/programs";
import { TechStack } from "@/components/pankh/tech-stack";
import { Contact } from "@/components/pankh/contact";
import { Footer } from "@/components/pankh/footer";
import "./studio.css";

export default function Home() {
  const [interest, choose] = useState("");
  const [model, setModel] = useState("");
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Services choose={choose} />
        <Work />
        <Industries choose={choose} />
        <Programs choose={setModel} />
        <Process />
        <TechStack />
        <Contact
          interest={interest}
          choose={choose}
          model={model}
          setModel={setModel}
        />
      </main>
      <Footer />
    </>
  );
}
