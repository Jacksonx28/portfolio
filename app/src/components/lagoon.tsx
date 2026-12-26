// A hand-drawn elevation of the Lekki–Ikoyi crossing, behind the lab.
export function Lagoon() {
  return (
    <svg
      viewBox="0 0 900 454"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      className="lagoon"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="649" cy="198" r="59" fill="#ffc458" stroke="none" />
      <g opacity=".52" strokeWidth="1.3">
        <path d="M99 338v-39h18v18h10v-41h22v-10h7v10h7v53h10v-38h24v28h16v-61h7v-14h4v14h6v46h23v-18h17v35h26v24M660 339v-29h25v9h12v-58h8v-15h6v16h15v51h19v-27h19v15h18v-68h20v95h13v-29h15v-27h19v70m-59-106v65m6-65v53m-91-23v36m7-36v35m-567-21v28" />
        <path d="M116 338h121m413 1h171M698 351h98m6 1h22m-105 8h43M248 351h52m-132 0h53m-45 11h45m14 6h38" />
      </g>
      <g strokeWidth="1.8">
        <path d="M438 324Q559 313 617 308Q727 300 849 310M465 329Q595 313 678 312Q756 310 865 316" />
        <path d="M558 317 591 93l6-17 5 17 34 214m-68 9 29-178 29 170M592 96l-2 47m12-46 3 50M581 200l15 31 16-31m-42 103 27-65 28 66" />
        {Array.from({ length: 13 }, (_, i) => (
          <path
            key={i}
            d={`M${604 + i * 1.32} ${106 + i * 9.4} L${789 - 12 * i} ${303 + Math.abs(i - 7) * 0.57} M${590 - i * 1.38} ${106 + i * 9.4} L${401 + 12 * i} ${325 - i * 0.62}`}
            strokeWidth="1.12"
          />
        ))}
        <path d="M558 320v33h14l3-33m48-6 2 38h13l-2-39m89-2v33h8v-32m78 3v29h6v-29" />
        <path d="M598 75V60m-3 6h7M592 100l11-1M579 263l36 1" />
      </g>
      <g strokeWidth="1.55">
        <path d="M62 350h69m-36 6h46m396-2 182-1m-169 7h36m24 0h45m-74 16h28m13-4h72m-144 8h39m41 11h41m-86 5h33m-38 14h27m-452-35h54m-14 15h62m-18-12h69m342 31h26m70-50h80m-65 18h61" />
        <path d="M697 381q23-7 45-4l-9 8h-28zM720 376l1-25 16 23zM718 375l-9-2 9-14z" />
        <path
          d="M93 159q11-2 16 6 5-11 14-11M128 133q8-1 12 4 2-6 11-8M697 104q6-5 14-1 0-8 11-14M732 134q9-4 13 1 4-7 11-7"
          strokeWidth="2.5"
        />
      </g>
    </svg>
  );
}
