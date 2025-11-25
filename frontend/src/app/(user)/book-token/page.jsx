'use client'

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft, X } from "lucide-react";

export default function TokenBookingUI() {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);
  const [selectedBranch, setSelectedBranch] = useState(null);

  const services = ["Passport Renewal", "CNIC New", "CNIC Update", "Visa Services"];
  const cities = ["Lahore", "Karachi", "Islamabad", "Gujranwala", "Sahiwal", "Faisalabad", "Gilgit"];
  const branches = ["DHA Branch", "Gulberg Branch", "Saddar Branch"];

  const next = () => setStep((s) => s + 1);
  const back = () => setStep((s) => s - 1);
  const cancel = () => console.log("Booking canceled");

  return (
    <div className="w-full flex flex-col items-center justify-center p-8 bg-gradient-to-b from-purple-50 to-white min-h-screen">

      <Card className="w-full max-w-xl p-6 shadow-2xl rounded-2xl bg-white border border-purple-200 relative">
        <CardContent className="relative">

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-3xl font-semibold mb-6 text-center text-purple-700"
          >
            {step === 1 && "Select Service"}
            {step === 2 && "Select City"}
            {step === 3 && "Select Branch"}
          </motion.h2>

          {/* Steps */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 gap-4 max-h-64 overflow-y-auto pr-1"
            >
              {services.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedService(s)}
                  className={`p-4 border rounded-xl text-left shadow-sm hover:shadow-lg transition-all bg-white ${selectedService === s
                    ? "border-purple-500 bg-purple-50 text-purple-700"
                    : "border-gray-200"
                    }`}
                >
                  {s}
                </button>
              ))}
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 gap-4 max-h-64 overflow-y-auto pr-1"
            >
              {cities.map((c) => (
                <button
                  key={c}
                  onClick={() => setSelectedCity(c)}
                  className={`p-4 border rounded-xl text-left shadow-sm hover:shadow-lg transition-all bg-white ${selectedCity === c
                    ? "border-purple-500 bg-purple-50 text-purple-700"
                    : "border-gray-200"
                    }`}
                >
                  {c}
                </button>
              ))}
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 gap-4 max-h-64 overflow-y-auto pr-1"
            >
              {branches.map((b) => (
                <button
                  key={b}
                  onClick={() => setSelectedBranch(b)}
                  className={`p-4 border rounded-xl text-left shadow-sm hover:shadow-lg transition-all bg-white ${selectedBranch === b
                    ? "border-purple-500 bg-purple-50 text-purple-700"
                    : "border-gray-200"
                    }`}
                >
                  <div className="font-medium">{b}</div>
                  <div className="text-sm text-gray-500">
                    <div>Address <span>Street#3 B#2</span></div>
                  </div>
                </button>
              ))}
            </motion.div>
          )}

          {/* Bottom navigation (Cancel left, Back/Next/Confirm right) */}
          <div className="flex justify-between items-center mt-8">

            {/* Cancel button left */}
            <Button
              variant="ghost"
              onClick={cancel}
              className="flex items-center gap-2 rounded-xl bg-white/80 hover:bg-white text-red-600 hover:text-red-800 border border-transparent shadow-sm"
            >
              <X className="w-4 h-4" />
              <span className="text-sm">Cancel</span>
            </Button>

            {/* Right buttons: Back + Next/Confirm */}
            <div className="flex gap-3">
              {step >= 2 && (
                <Button
                  variant="outline"
                  onClick={back}
                  className="rounded-xl border-purple-400 text-purple-600 flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </Button>
              )}

              {step < 3 && (
                <Button
                  onClick={next}
                  disabled={
                    (step === 1 && !selectedService) ||
                    (step === 2 && !selectedCity)
                  }
                  className="rounded-xl bg-purple-600 hover:bg-purple-700 text-white shadow-lg disabled:opacity-40 flex items-center gap-2"
                >
                  Next <ArrowRight className="w-4 h-4" />
                </Button>
              )}

              {step === 3 && (
                <Button
                  disabled={!selectedBranch}
                  onClick={() => console.log('Confirmed:', { selectedService, selectedCity, selectedBranch })}
                  className="rounded-xl bg-purple-600 hover:bg-purple-700 text-white shadow-lg disabled:opacity-40 flex items-center gap-2"
                >
                  Confirm <ArrowRight className="w-4 h-4" />
                </Button>
              )}
            </div>

          </div>

        </CardContent>
      </Card>
    </div>
  );
}
