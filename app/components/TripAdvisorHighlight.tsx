"use client";
import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function TripAdvisorHighlight() {
  useEffect(() => {
    // Dynamically load the TripAdvisor scripts on mount so they execute inside the containers.
    
    // Widget 1 - selfserveprop
    if (document.getElementById("TA_selfserveprop89") && !document.getElementById("ta-script-1")) {
      const script1 = document.createElement("script");
      script1.id = "ta-script-1";
      script1.src = "https://www.jscache.com/wejs?wtype=selfserveprop&uniq=89&locationId=34549572&lang=en_US&rating=true&nreviews=5&writereviewlink=true&popIdx=true&iswide=false&border=true&display_version=2";
      script1.async = true;
      document.body.appendChild(script1);
    }

    // Widget 2 - excellent938
    if (document.getElementById("TA_excellent938") && !document.getElementById("ta-script-2")) {
      const script2 = document.createElement("script");
      script2.id = "ta-script-2";
      script2.src = "https://www.jscache.com/wejs?wtype=excellent&uniq=938&locationId=34549572&lang=en_US&display_version=2";
      script2.async = true;
      document.body.appendChild(script2);
    }
  }, []);

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-[2rem] p-8 md:p-14 shadow-2xl border border-gray-100 flex flex-col md:flex-row items-center gap-12 justify-between"
        >
          {/* Left: QR Code and Link */}
          <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left gap-6">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Review Us On <span className="text-[#34E0A1]">TripAdvisor</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Had an amazing journey with Grand Royal Holidays? Scan the QR code or click the link below to share your experience with the world! Your feedback means everything to us.
            </p>
            
            <div 
              className="bg-white p-4 rounded-2xl shadow-lg border border-gray-100 w-48 h-48 flex items-center justify-center transform transition-transform hover:scale-105"
              style={{ position: 'relative' }}
            >
              <Image 
                src="/tripadvisor-qr.png" 
                alt="TripAdvisor QR Code" 
                fill
                className="object-contain p-2"
              />
            </div>
            
            <Link 
              href="https://www.tripadvisor.com/Attraction_Review-g297897-d34549572-Reviews-Grand_Royal_Holidays-Negombo_Western_Province.html"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center bg-black text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition-all gap-2 hover:shadow-lg"
            >
              Write a Review
              <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
            </Link>
          </div>

          {/* Right: TripAdvisor Widgets */}
          <div className="flex-1 flex flex-col sm:flex-row items-center justify-center gap-8 w-full mt-8 md:mt-0">
            {/* Widget 3: SelfServeProp */}
            <div id="TA_selfserveprop89" className="TA_selfserveprop transform transition-transform hover:scale-105">
              <ul id="2aaSjHhT4gOD" className="TA_links CVQqv1L">
                <li id="nwC4wuVyrvfq" className="6sHT1yR6pI">
                  <a target="_blank" href="https://www.tripadvisor.com/Attraction_Review-g297897-d34549572-Reviews-Grand_Royal_Holidays-Negombo_Western_Province.html">
                    <img src="https://www.tripadvisor.com/img/cdsi/img2/branding/v2/Tripadvisor_lockup_horizontal_secondary_registered-11900-2.svg" alt="TripAdvisor"/>
                  </a>
                </li>
              </ul>
            </div>
            
            {/* Widget 1: Excellent 938 */}
            <div id="TA_excellent938" className="TA_excellent transform transition-transform hover:scale-105">
              <ul id="hKdb8HP3" className="TA_links 7V35Kh9CBV3">
                <li id="Rv9NtRyh7" className="7L3unbyd">
                  <a target="_blank" href="https://www.tripadvisor.com/Attraction_Review-g297897-d34549572-Reviews-Grand_Royal_Holidays-Negombo_Western_Province.html">
                    <img src="https://static.tacdn.com/img2/brand_refresh/Tripadvisor_lockup_horizontal_secondary_registered.svg" alt="TripAdvisor" className="widEXCIMG" id="CDSWIDEXCLOGO"/>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
