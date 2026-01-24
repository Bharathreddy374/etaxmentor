"use client";

import { useState, useEffect } from "react";

export default function ITR1Page() {
  const [step, setStep] = useState<number>(1);
  const [assessmentYear, setAssessmentYear] = useState<string>("");
  const [regime, setRegime] = useState<string>("");

  const canContinueStep1 = Boolean(assessmentYear && regime);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 font-sans text-slate-800 py-6 px-4" style={{ padding: '24px 20px' }}>
      <div className="w-full max-w-5xl bg-white rounded-[30px] shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)] p-6 md:p-8 transition-all duration-300">
        <h1 className="text-3xl font-bold text-center mb-4 mt-4" style={{ marginBottom: '16px', marginTop: '16px' }}>
          ITR Filing - 4
        </h1>
        {step === 1 && (
          <StepOne
            assessmentYear={assessmentYear}
            setAssessmentYear={setAssessmentYear}
            regime={regime}
            setRegime={setRegime}
            canContinue={canContinueStep1}
            setStep={setStep}
          />
        )}

        {step === 2 && <StepTwo setStep={setStep} />}

        {step === 3 && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-8">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Thank You!</h2>
            <p className="text-gray-600 text-xl">Your details have been submitted successfully.</p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ================= STEP 1 COMPONENT ================= */
/* ================= STEP 1 COMPONENT ================= */
function StepOne({
  assessmentYear,
  setAssessmentYear,
  regime,
  setRegime,
  canContinue,
  setStep,
}: {
  assessmentYear: string;
  setAssessmentYear: (val: string) => void;
  regime: string;
  setRegime: (val: string) => void;
  canContinue: boolean;
  setStep: (n: number) => void;
}) {
  return (
    <div className="flex flex-col items-center w-full">

      {/* HEADER */}
      <div className="text-center mb-4">
        <h1 className="text-3xl md:text-4xl font-bold text-[#1F2937] leading-tight mb-4">
          File Your <span className="text-[#00D2C6]">Income Tax Return</span>
          <br />
          with eTaxMentor
        </h1>

        <div className="space-y-1 text-gray-500 text-sm md:text-[15px] font-medium leading-relaxed max-w-xl mx-auto">
          <p>
            <span className="font-bold text-gray-700">eTaxMentor</span> makes ITR filing simple, smart, and stress-free.
          </p>
        </div>
      </div>

      {/* ELIGIBLE FOR SECTION */}
      <div className="h-2"></div> {/* Reduced space */}
      <div className="w-full max-w-sm bg-blue-50/50 border border-blue-100 rounded-xl p-3 mb-6">
        <h3 className="text-lg font-bold text-gray-500 uppercase tracking-widest mb-4 mt-4 text-center" style={{ marginBottom: '16px', marginTop: '16px' }}>
          Eligible For:
        </h3>
        <ul className="flex flex-col gap-4 text-sm text-gray-700 font-medium pl-12 mb-4" style={{ paddingLeft: '48px', gap: '16px', marginBottom: '16px' }}>
          <li className="flex items-start gap-2">
            <span className="text-[#00D2C6] font-bold mt-0.5">✓</span>
            <span>Business under Section 44AD</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#00D2C6] font-bold mt-0.5">✓</span>
            <span>Profession under Section 44ADA</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#00D2C6] font-bold mt-0.5">✓</span>
            <span>Income from Salary/Pension</span>
          </li>
        </ul>
      </div>
      <div className="h-2"></div> {/* Reduced space */}


      {/* GRAY FORM BOX */}
      <div className="w-[90%] mx-auto bg-[#F3F4F6] rounded-2xl p-6 mb-6 shadow-sm border border-gray-100" style={{ width: '90%', margin: '0 auto 24px auto', padding: '24px' }}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">

          {/* LEFT: Assessment Year */}
          <div className="flex flex-col">
            <label className="text-base font-bold text-[#4B5563] uppercase tracking-wider mb-6" style={{ marginBottom: '24px' }}>
              Assessment Year
            </label>
            <div className="relative">
              <select
                className="w-full appearance-none bg-white border border-transparent rounded-lg px-5 py-5 text-gray-600 text-lg font-medium focus:outline-none focus:ring-2 focus:ring-[#00D2C6]/50 shadow-sm cursor-pointer transition-all"
                style={{ paddingLeft: '18px' }}
                value={assessmentYear}
                onChange={(e) => setAssessmentYear(e.target.value)}
              >
                <div className="h-4"></div>
                <option value="">Choose Year</option>
                <option value="FY 2024-25 (AY 2025-26)">FY 2024-25 (AY 2025-26)</option>
                <option value="FY 2023-24 (AY 2024-25)">FY 2023-24 (AY 2024-25)</option>
                <option value="FY 2022-23 (AY 2023-24)">FY 2022-23 (AY 2023-24)</option>
                <option value="FY 2021-22 (AY 2022-23)">FY 2021-22 (AY 2022-23)</option>
                <option value="FY 2020-21 (AY 2021-22)">FY 2020-21 (AY 2021-22)</option>
                <option value="FY 2019-20 (AY 2020-21)">FY 2019-20 (AY 2020-21)</option>
                <option value="FY 2018-19 (AY 2019-20)">FY 2018-19 (AY 2019-20)</option>
                <option value="FY 2017-18 (AY 2018-19)">FY 2017-18 (AY 2018-19)</option>
                <option value="FY 2016-17 (AY 2017-18)">FY 2016-17 (AY 2017-18)</option>
                <option value="FY 2015-16 (AY 2016-17)">FY 2015-16 (AY 2016-17)</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 1L5 5L9 1" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>

          {/* RIGHT: Regime Selection */}
          <div className="flex flex-col">
            <label className="text-base font-bold text-[#4B5563] uppercase tracking-wider mb-6" style={{ marginBottom: '24px' }}>
              Select Your Regime
            </label>

            <div className="flex flex-col gap-4">
              {["Old Regime", "New Regime"].map((option) => (
                <label
                  key={option}
                  className="flex items-center gap-3 bg-white px-5 py-5 rounded-lg shadow-sm cursor-pointer border border-transparent hover:border-[#00D2C6] transition-all group"
                  style={{ paddingLeft: '18px' }}
                >
                  <div className="relative flex items-center justify-center">
                    <input
                      type="radio"
                      name="regime"
                      value={option}
                      checked={regime === option}
                      onChange={() => setRegime(option)}
                      className="peer appearance-none h-4 w-4 rounded-full border border-gray-300 checked:border-gray-800 transition-colors"
                    />
                    <div className="absolute h-2 w-2 rounded-full bg-gray-800 scale-0 peer-checked:scale-100 transition-transform duration-200"></div>
                  </div>
                  <span className="text-gray-700 text-lg font-semibold">
                    {option}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CONTINUE BUTTON - INCREASED SIZE */}
      <div className="h-2"></div> {/* Reduced space */}
      <button disabled={!canContinue}
        onClick={() => setStep(2)}
        className="w-1/2 mb-6 group relative flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 
        disabled:bg-gray-200 disabled:cursor-not-allowed text-white py-3 rounded-2xl font-bold text-lg 
            transition-all active:scale-[0.98]"
        style={{ width: '50%', marginBottom: '24px' }}>
        Continue
      </button>

    </div >
  );
}
/* ================= STEP 2 COMPONENT ================= */
const iconClass = "w-7 h-7 text-[#00D2C6]";

const Icons = {
  Individual: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="28"
      height="28"
      viewBox="0 0 20 20"
      fill="#00D2C6"
    >
      <path
        fillRule="evenodd"
        d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
        clipRule="evenodd"
      />
    </svg>
  ),

  HUF: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="28"
      height="28"
      viewBox="0 0 20 20"
      fill="#00D2C6"
    >
      <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  ),

  Firm: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#00D2C6"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
    </svg>
  ),

  LLP: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#00D2C6"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      <path d="M17 20h5v-2a3 3 0 00-5.356-1.857" />
      <path d="M7 20H2v-2a3 3 0 015.356-1.857" />
    </svg>
  ),

  Company: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#00D2C6"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 17v-2m3 2v-4m3 4v-6" />
      <path d="M7 3h6l4 4v14H7z" />
    </svg>
  ),

  Trust: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#00D2C6"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 10h18M5 10V7a2 2 0 012-2h10a2 2 0 012 2v3" />
    </svg>
  ),

  MutualFund: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#00D2C6"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 12h6m-6 4h6" />
      <path d="M7 3h6l4 4v14H7z" />
    </svg>
  ),

  GST: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#00D2C6"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 8c-2 0-3 1-3 2s1 2 3 2 3 1 3 2-1 2-3 2" />
      <circle cx="12" cy="12" r="9" />
    </svg>
  ),
};


function StepTwo({ setStep }: { setStep: (n: number) => void }) {
  const [form, setForm] = useState({
    regId: "",
    name: "",
    email: "",
    phone: "",
    section: "",
    purpose: "",
    file: null as File | null,
    agree: false,
    category: "",
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const user = JSON.parse(localStorage.getItem("user") || "{}");
        setForm(prev => ({
          ...prev,
          name: user.name || "",
          email: user.email || "",
          phone: user.phone || "",
        }));
      } catch {
        // ignore errors
      }
    }
  }, []);

  const emailValid = form.email.endsWith("@gmail.com");
  const phoneValid = /^[0-9]{10}$/.test(form.phone);

  const canContinue =
    form.category &&
    form.regId &&
    form.name &&
    emailValid &&
    phoneValid &&
    form.section &&
    form.purpose &&
    form.file &&
    form.agree;

  const categories = [
    { name: "Individual", icon: <Icons.Individual /> },
    { name: "Hindu Undivided Family (HUF)", icon: <Icons.HUF /> },
    { name: "Firm (excluding LLP)", icon: <Icons.Firm /> },
    { name: "LLP", icon: <Icons.LLP /> },
    { name: "Company/Form 16A", icon: <Icons.Company /> },
    { name: "Trust / Political Party", icon: <Icons.Trust /> },
    { name: "Mutual Fund Resources", icon: <Icons.MutualFund /> },
    { name: "GST", icon: <Icons.GST /> },
  ];

  return (
    <div className="flex flex-col gap-6" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Step Header */}
      <div className="flex items-center justify-between px-16" style={{ padding: '0 64px' }}>
        <button
          onClick={() => setStep(1)}
          className="text-base text-gray-500 hover:text-gray-900 flex items-center gap-2 transition-colors font-medium"
        >
          <span>←</span> Back
        </button>
        <h2 className="text-2xl font-bold text-gray-900">
          Select Category & Fill Details.
        </h2>
        <div className="w-10"></div>
      </div>

      {/* TWO COLUMN LAYOUT */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 px-16 pb-16 pt-0 items-stretch" style={{ padding: '0px 64px 64px 64px' }}>
        {/* LEFT SIDE: Category Grid */}
        <div className="w-full h-full">
          <div className="grid grid-cols-2 gap-8 content-start p-10 bg-white rounded-2xl border-2 border-gray-300 shadow-sm flex-1 h-full" style={{ padding: '40px' }}>
            {categories.map((item) => (
              <div
                key={item.name}
                onClick={() => setForm({ ...form, category: item.name })}
                className={`flex flex-col items-center justify-center rounded-2xl p-4 cursor-pointer transition-all duration-300 text-center h-40 border shadow-[0_2px_8px_rgba(0,0,0,0.04)]
                  ${form.category === item.name
                    ? "border-[#00D2C6] ring-1 ring-[#00D2C6] bg-white shadow-md transform scale-[1.02]"
                    : "border-gray-100 hover:border-[#00D2C6] hover:shadow-md bg-white"
                  }`}
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center mb-6 transition-colors ${form.category === item.name ? "bg-[#B2EBF2]" : "bg-[#E0F7FA]"
                    }`}
                  style={{ marginBottom: '24px' }}
                >
                  {item.icon}
                </div>
                <p
                  className={`text-sm font-bold leading-tight px-2 ${form.category === item.name ? "text-gray-900" : "text-gray-600"
                    }`}
                >
                  {item.name}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE: Conditional Rendering */}
        <div className="w-full h-full">
          {/* If NO category selected -> Show Placeholder */}
          {!form.category ? (
            <div className="flex flex-col items-center justify-center h-full border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50/50 p-10 text-center min-h-[400px]">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Please Select a Category</h3>
              <p className="text-gray-500 max-w-xs mx-auto">
                Choose a category from the left to proceed with filling your details.
              </p>
            </div>
          ) : (
            /* If category selected -> Show Form */
            <div className="flex flex-col gap-6 animate-fadeIn p-10 bg-white rounded-2xl border-2 border-gray-300 shadow-sm flex-1 h-full" style={{ padding: '40px' }}>
              <div className="flex items-center gap-3 mb-6 p-5 bg-blue-50 text-blue-900 rounded-xl text-lg font-bold border border-blue-100 shadow-sm">
                <span className="pl-6" style={{ paddingLeft: '24px' }}>Selected Category:</span>
                <span className="text-blue-700 underline decoration-2 underline-offset-4">{form.category}</span>
              </div>

              <input
                placeholder="Registration ID / Application ID"
                className="w-full border border-gray-200 rounded-xl px-5 py-4 pl-8 text-base focus:bg-white bg-gray-50 focus:ring-1 focus:ring-[#00D2C6] focus:border-[#00D2C6] outline-none transition-all shadow-sm"
                style={{ paddingLeft: '20px' }}
                onChange={(e) => setForm({ ...form, regId: e.target.value })}
              />

              <input
                placeholder="Full Name"
                value={form.name}
                className="w-full border border-gray-200 rounded-xl px-5 py-4 pl-8 text-base focus:bg-white bg-gray-50 focus:ring-1 focus:ring-[#00D2C6] focus:border-[#00D2C6] outline-none transition-all shadow-sm"
                style={{ paddingLeft: '20px' }}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />

              <input
                placeholder="Email ID (gmail only)"
                value={form.email}
                className={`w-full border rounded-xl px-5 py-4 pl-8 text-base outline-none transition-all shadow-sm focus:bg-white bg-gray-50 ${!emailValid && form.email
                  ? "border-red-300 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                  : "border-gray-200 focus:ring-1 focus:ring-[#00D2C6] focus:border-[#00D2C6]"
                  }`}
                style={{ paddingLeft: '20px' }}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />

              <input
                placeholder="Phone Number"
                value={form.phone}
                className={`w-full border rounded-xl px-5 py-4 pl-8 text-base outline-none transition-all shadow-sm focus:bg-white bg-gray-50 ${!phoneValid && form.phone
                  ? "border-red-300 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                  : "border-gray-200 focus:ring-1 focus:ring-[#00D2C6] focus:border-[#00D2C6]"
                  }`}
                style={{ paddingLeft: '20px' }}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />

              {/* Section Selection for ITR-4 */}
              {/* Section Selection for ITR-4 */}
              <div className="w-full flex flex-col gap-4 py-5 border border-gray-200 rounded-xl bg-gray-50 shadow-sm transition-colors" style={{ paddingLeft: '20px', paddingRight: '20px' }}>
                <label className="text-base font-bold text-[#4B5563] uppercase tracking-wider">
                  Select Applicable Section:
                </label>
                <div className="flex flex-col gap-3 mt-1">
                  {["Section 44AD", "Section 44ADA"].map((sec) => (
                    <label
                      key={sec}
                      className="flex items-center gap-3 cursor-pointer group p-2 rounded-lg hover:bg-white transition-colors"
                    >
                      <div className="relative flex items-center justify-center">
                        <input
                          type="radio"
                          name="section"
                          value={sec}
                          checked={form.section === sec}
                          onChange={(e) => setForm({ ...form, section: e.target.value })}
                          className="peer appearance-none h-5 w-5 rounded-full border border-gray-300 checked:border-[#00D2C6] transition-colors"
                        />
                        <div className="absolute h-2.5 w-2.5 rounded-full bg-[#00D2C6] scale-0 peer-checked:scale-100 transition-transform duration-200"></div>
                      </div>
                      <span className="text-gray-700 text-base font-medium group-hover:text-[#00D2C6] transition-colors">
                        {sec}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <textarea
                placeholder="Purpose of Tax / Message"
                rows={4}
                className="w-full border border-gray-200 rounded-xl px-5 py-4 pl-8 text-base focus:bg-white bg-gray-50 focus:ring-1 focus:ring-[#00D2C6] focus:border-[#00D2C6] outline-none transition-all resize-none shadow-sm"
                style={{ paddingLeft: '20px' }}
                onChange={(e) => setForm({ ...form, purpose: e.target.value })}
              />

              <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-[#00D2C6] bg-gray-50 hover:bg-white transition-all cursor-pointer group">
                <p className="text-sm text-gray-500 group-hover:text-[#00D2C6] mb-3">
                  Drag & drop documents here or click to upload
                </p>
                <input
                  type="file"
                  className="hidden"
                  id="file-upload"
                  onChange={(e) => setForm({ ...form, file: e.target.files?.[0] || null })}
                />
                <label
                  htmlFor="file-upload"
                  className="inline-block px-6 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium cursor-pointer shadow-sm text-gray-600 hover:text-[#00D2C6] hover:border-[#00D2C6] transition-all"
                >
                  {form.file ? form.file.name : "Choose File"}
                </label>
              </div>

              <label className="flex items-center gap-3 text-sm text-gray-600 cursor-pointer select-none mt-2">
                <input
                  type="checkbox"
                  checked={form.agree}
                  onChange={(e) => setForm({ ...form, agree: e.target.checked })}
                  className="accent-[#00D2C6] w-5 h-5 rounded cursor-pointer"
                />
                I agree to the Terms & Conditions
              </label>

              <button
                disabled={!canContinue}
                onClick={() => setStep(3)}
                className="w-full bg-[#5E81F4] hover:bg-[#4b6fe0] text-white py-5 rounded-xl font-bold text-lg tracking-wide transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg mt-4"
              >
                Continue
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}