// An illustrative blueprint of the InfoSec Bank target, marked up the way a tester
// would plan an assessment. The questions are generic test areas, not disclosed findings.
export default function BankMarkup() {
  const line = { fill: "none", stroke: "#17141F", strokeOpacity: 0.85, strokeWidth: 1.2 } as const;
  const faint = { fill: "none", stroke: "#6B3FF5", strokeOpacity: 0.45, strokeWidth: 1 } as const;
  const red = { fill: "none", stroke: "#FF5B14", strokeWidth: 1.6 } as const;
  const note = {
    fill: "#FF5B14",
    fontFamily: '"Archivo Variable", sans-serif',
    fontStyle: "italic" as const,
    fontSize: 17,
    style: { fontVariationSettings: '"wdth" 62' },
  };
  return (
    <svg viewBox="0 0 700 450" className="h-auto w-full" role="img" aria-labelledby="bank-title">
      <title id="bank-title">Blueprint of the InfoSec Bank web app with test areas circled in red</title>
      {/* browser frame */}
      <rect x="40" y="30" width="480" height="370" {...line} />
      <line x1="40" y1="58" x2="520" y2="58" {...faint} />
      <circle cx="56" cy="44" r="4" {...faint} />
      <circle cx="70" cy="44" r="4" {...faint} />
      <rect x="96" y="37" width="300" height="14" {...faint} />
      <text x="104" y="48" fill="#5E5875" fontSize="10" fontFamily="IBM Plex Mono">infosec-bank.local/accounts/1042</text>

      {/* sidebar */}
      <rect x="40" y="58" width="110" height="342" {...faint} />
      <text x="58" y="88" fill="#17141F" fontSize="14" fontWeight="700" fontFamily="Archivo Variable">InfoSec Bank</text>
      {["Accounts", "Transfers", "Statements", "Support"].map((t, i) => (
        <text key={t} x="58" y={124 + i * 28} fill="#5E5875" fontSize="12" fontFamily="Archivo Variable">{t}</text>
      ))}

      {/* balance card */}
      <rect x="172" y="80" width="326" height="92" {...line} />
      <text x="190" y="106" fill="#5E5875" fontSize="11" fontFamily="Archivo Variable">Savings account ••1042</text>
      <text x="190" y="146" fill="#17141F" fontSize="30" fontWeight="800" fontFamily="Archivo Variable">₹ 4,82,150.00</text>

      {/* transfer form */}
      <rect x="172" y="190" width="326" height="120" {...line} />
      <text x="190" y="214" fill="#17141F" fontSize="13" fontWeight="600" fontFamily="Archivo Variable">Transfer money</text>
      <rect x="190" y="226" width="140" height="26" {...faint} />
      <rect x="342" y="226" width="138" height="26" {...faint} />
      <text x="198" y="243" fill="#5E5875" fontSize="10" fontFamily="Archivo Variable">To account</text>
      <text x="350" y="243" fill="#5E5875" fontSize="10" fontFamily="Archivo Variable">Amount</text>
      <rect x="190" y="266" width="90" height="28" fill="#6B3FF5" />
      <text x="206" y="284" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="Archivo Variable">Send</text>

      {/* search + table */}
      <rect x="172" y="326" width="326" height="56" {...faint} />
      <rect x="186" y="338" width="170" height="20" {...faint} />
      <text x="194" y="352" fill="#5E5875" fontSize="10" fontFamily="Archivo Variable">Search transactions</text>

      {/* orange markups */}
      <ellipse cx="300" cy="44" rx="58" ry="14" {...red} />
      <path d="M358 40 C 420 22, 480 22, 530 30" {...red} />
      <text x="534" y="36" {...note}>whose account is this?</text>

      <ellipse cx="410" cy="239" rx="80" ry="22" {...red} />
      <path d="M490 236 C 520 236, 540 220, 548 200" {...red} />
      <text x="534" y="194" {...note}>negative amounts?</text>

      <rect x="182" y="260" width="108" height="40" {...red} strokeDasharray="5 4" />
      <path d="M236 300 C 236 318, 120 300, 70 420" {...red} />
      <text x="20" y="440" {...note}>replay the request?</text>

      <ellipse cx="271" cy="348" rx="96" ry="18" {...red} />
      <path d="M367 352 C 450 380, 510 392, 532 404" {...red} />
      <text x="534" y="420" {...note}>what does input do here?</text>
    </svg>
  );
}
