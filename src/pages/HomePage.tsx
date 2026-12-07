import HeroColumnGrid from "@/components/sections/hero/HeroColumnGrid";
import ServicesIndustryTiles from "@/components/sections/features/ServicesIndustryTiles";
import GalleryProjectTrack from "@/components/sections/gallery/GalleryProjectTrack";
import MetricsRingPanel from "@/components/sections/metrics/MetricsRingPanel";
import AboutIntroStatement from "@/components/sections/about/AboutIntroStatement";
import TestimonialDeepCoverflow from "@/components/sections/testimonial/TestimonialDeepCoverflow";
import ContactColumnWindow from "@/components/sections/contact/ContactColumnWindow";
import LoaderHairlineColumns from "@/components/loaders/LoaderHairlineColumns";

export default function HomePage() {
  return (
    <>
      <LoaderHairlineColumns
        brand="JIN MARINE SYSTEMS"
      />

      <div id="hero" data-webild-section="HeroColumnGrid" data-webild-section-id="HeroColumnGrid-1" data-section="hero" data-scene>
        <HeroColumnGrid
          title="Marine Parts & Offshore Equipment"
          description="Pumps, valves, and replacement components for vessels and offshore facilities."
          primaryButton={{
            text: "Explore Parts",
            href: "#gallery"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/steel-pipelines-cables-plant_1359-1115.jpg"
          imageAlt="industrial steel valves and pipes"
          introDelay={1.7}
        />
      </div>

      <div id="services" data-webild-section="ServicesIndustryTiles" data-webild-section-id="ServicesIndustryTiles-1" data-section="services">
        <ServicesIndustryTiles
          title="Built for seawater, built to disassemble"
          linkText="Add to RFQ"
          items={[
            {
              title: "Pump Casing",
              description: "Cast iron casing engineered for high-pressure seawater intake.",
              facts: [
                "Ductile cast iron body",
                "PN16 flange bolt pattern",
                "Corrosion resistant coating"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-mechanical-screws_23-2148557965.jpg",
              imageAlt: "arrangement of mechanical screws",
              href: "#contact"
            },
            {
              title: "Bronze Impeller",
              description: "Moves seawater through the pump with high centrifugal force.",
              facts: [
                "Bronze alloy casting",
                "Dynamically balanced rotor",
                "High cavitation resistance"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/harvesters-combine-parts-plant-are-waiting-sales_146671-19059.jpg",
              imageAlt: "industrial harvester parts at plant",
              href: "#contact"
            },
            {
              title: "Mechanical Seal",
              description: "Precision leak barrier built for tough saltwater service.",
              facts: [
                "Silicon carbide faces",
                "316 stainless spring",
                "Zero leakage shaft seal"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-view-cylindrical-grinder-industrial-concept_181624-17731.jpg",
              imageAlt: "industrial stainless steel pipe system",
              href: "#contact"
            },
            {
              title: "Drive Shaft",
              description: "Stainless shaft transferring torque directly to the impeller.",
              facts: [
                "Duplex stainless steel",
                "Precision ground finish",
                "Keyed coupling fitment"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/open-hard-disk-black-background_1401-420.jpg",
              imageAlt: "Open hard disk on a black background",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryProjectTrack" data-webild-section-id="GalleryProjectTrack-1" data-section="gallery" data-scene>
        <GalleryProjectTrack
          title="Shipboard Hardware Supply"
          hoverLabel="Inspect Item"
          button={{
            text: "Request a Quote",
            href: "#contact"
          }}
          items={[
            {
              title: "Seawater Pumps & Seals",
              imageSrc: "https://img.b2bpic.net/free-photo/spare-part-water-pump-isolated-white_627829-7479.jpg",
              imageAlt: "spare part for water pump"
            },
            {
              title: "Valves & Actuators",
              imageSrc: "https://img.b2bpic.net/free-photo/sanitary-equipment_93675-132304.jpg",
              imageAlt: "plastic valves and pipe fittings"
            },
            {
              title: "Piping & Flanges",
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-shot-metal-beer-kegs_181624-44368.jpg",
              imageAlt: "Closeup shot of metal beer kegs"
            },
            {
              title: "Deck Machinery Parts",
              imageSrc: "https://img.b2bpic.net/free-photo/metal-bicycle-chain-closeup_169016-4945.jpg",
              imageAlt: "metal Bicycle chain. closeup"
            },
            {
              title: "Line Strainers",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-brewery-factory-interior-pipe-lines-other-equipment-tool-plant-workshop-industrial-background-metal-pipes-closeup-industrial-plant-inside-view-maze-pipes-background_645730-825.jpg",
              imageAlt: "Modern brewery factory interior pipe lines and other equipment tool in plant workshop Industrial background Metal pipes closeup Industrial plant inside view Maze of pipes background"
            },
            {
              title: "Winch Brake Linings",
              imageSrc: "https://img.b2bpic.net/free-photo/dumbbell_1203-6627.jpg",
              imageAlt: "Dumbbell"
            }
          ]}
        />
      </div>

      <div id="metrics" data-webild-section="MetricsRingPanel" data-webild-section-id="MetricsRingPanel-1" data-section="metrics">
        <MetricsRingPanel
          title="Vessel Systems"
          items={[
            {
              value: "3",
              label: "Vessel application zones"
            },
            {
              value: "100%",
              label: "Class certified parts"
            },
            {
              value: "24/7",
              label: "Global yard dispatch"
            },
            {
              value: "500+",
              label: "Standard marine pumps"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutIntroStatement" data-webild-section-id="AboutIntroStatement-1" data-section="about">
        <AboutIntroStatement
          label="Global Supply"
          title="Jin Marine Systems delivers high-precision pumps, valves, and deck equipment to shipowners, shipyards, and marine repair firms worldwide to accelerate vessel turnaround."
          button={{
            text: "Explore Parts",
            href: "#gallery"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/modern-chemical-production-equipment-found-inside-manufacture-background_645730-818.jpg"
          imageAlt="modern chemical production equipment"
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialDeepCoverflow" data-webild-section-id="TestimonialDeepCoverflow-1" data-section="testimonial">
        <TestimonialDeepCoverflow
          title="Verified by Marine Procurement Teams"
          description="How global shipping lines and repair yards rely on our marine parts supply speed."
          items={[
            {
              name: "Callum Morales",
              role: "Chief Engineer",
              quote: "Jin Marine supplied mechanical seals directly to drydock within 48 hours, keeping our vessel on schedule.",
              imageSrc: "https://img.b2bpic.net/free-photo/man-suit_1321-1163.jpg",
              imageAlt: "the man in the suit"
            },
            {
              name: "Chloe Turner",
              role: "Procurement Manager",
              quote: "The exploded part diagrams simplified our RFQ process when matching exact flange and impeller specs.",
              imageSrc: "https://img.b2bpic.net/free-photo/brunette-businesswoman-using-laptop_23-2148141729.jpg",
              imageAlt: "Brunette businesswoman using laptop"
            },
            {
              name: "Nathan Patel",
              role: "Technical Director",
              quote: "Critical butterfly valves and strainers arrived fully certified for our offshore platform overhaul.",
              imageSrc: "https://img.b2bpic.net/free-photo/firewoman-her-uniform-with-safety-helmet_176474-93163.jpg",
              imageAlt: "Firewoman in her uniform with a safety helmet"
            },
            {
              name: "Imogen Henderson",
              role: "Maintenance Lead",
              quote: "Their replacement pumps and winches fit our engine room piping perfectly without custom adapters.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-lady-crossing-bridge-city_1157-17806.jpg",
              imageAlt: "young lady crossing the bridge in the city"
            },
            {
              name: "Jordan Okafor",
              role: "Purchasing Specialist",
              quote: "Submitting nameless part tags via the RFQ tool helped us identify legacy pump casings quickly.",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-driving-warehouse-loading-machine_23-2148923132.jpg",
              imageAlt: "Woman driving warehouse loading machine"
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactColumnWindow" data-webild-section-id="ContactColumnWindow-1" data-section="contact">
        <ContactColumnWindow
          title="Request a Quote"
          submitText="Submit Request"
          successText="RFQ received. Our team will reply within 24 hours."
          images={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/steel-pipelines-cables-plant_1359-138.jpg",
              imageAlt: "steel pipelines and cables in plant"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/photo-automobile-production-line-modern-car-assembly-plant-auto-industry-interior-hightech-factory-modern-production_645730-778.jpg",
              imageAlt: "Photo of automobile production line Modern car assembly plant Auto industry Interior of a hightech factory modern production"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/interior-view-steel-factory_1359-184.jpg",
              imageAlt: "interior view of steel factory"
            }
          ]}
          sendingText="Sending RFQ..."
          errorText="Submission failed. Please try again."
          labels={{
            name: "Full Name / Title",
            company: "Company / Vessel Name or IMO",
            email: "Work Email Address",
            message: "Part Numbers, Drawing Notes, or Request Details"
          }}
        />
      </div>
    </>
  );
}
