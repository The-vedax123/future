const RED_FLAG_PATTERNS = [
  { pattern: /double your money|2x your money|triple your money/i, flag: 'Double your money language' },
  { pattern: /guaranteed|100% profit|no loss|risk.?free|no risk/i, flag: 'Guaranteed profit or no risk mentioned' },
  { pattern: /daily returns?|weekly returns?|earn \d+% (daily|weekly)/i, flag: 'Unrealistic returns' },
  { pattern: /limited slots?|only \d+ spots?|hurry|act now|last chance|today only/i, flag: 'Pressure to join quickly' },
  { pattern: /whatsapp|telegram group|join (our )?group/i, flag: 'WhatsApp-only or group communication' },
  { pattern: /registration fee|pay (to )?join|activation fee|membership fee/i, flag: 'Pay registration fee first' },
  { pattern: /referral|invite friends|bring \d+ people|network marketing/i, flag: 'Referral-based earning' },
  { pattern: /not registered|no license|unregistered/i, flag: 'No registered company mentioned' },
  { pattern: /invest (k|kwacha)?\s*\d+.*(receive|get|return).*\d+/i, flag: 'Unrealistic return promise' },
  { pattern: /in \d+ days?|within \d+ days?|3 days|7 days/i, flag: 'Very short return period' },
  { pattern: /send money|deposit now|transfer to/i, flag: 'Pressure to send money quickly' },
  { pattern: /secret|exclusive|insider/i, flag: 'Unclear or secretive business model' },
];

export function analyzeScamMessage(message) {
  const text = message.toLowerCase();
  const redFlags = [];
  const foundFlags = new Set();

  for (const { pattern, flag } of RED_FLAG_PATTERNS) {
    if (pattern.test(message) && !foundFlags.has(flag)) {
      foundFlags.add(flag);
      redFlags.push(flag);
    }
  }

  const investMatch = message.match(/invest\s*(?:k|kwacha)?\s*([\d,]+)/i);
  const returnMatch = message.match(/(?:receive|get|return)\s*(?:k|kwacha)?\s*([\d,]+)/i);
  if (investMatch && returnMatch) {
    const invested = parseFloat(investMatch[1].replace(/,/g, ''));
    const returned = parseFloat(returnMatch[1].replace(/,/g, ''));
    if (returned > invested * 2 && !foundFlags.has('Unrealistic return promise')) {
      redFlags.push('Unrealistic return promise');
      foundFlags.add('Unrealistic return promise');
    }
  }

  let riskLevel = 'Low Risk';
  let explanation = 'No major red flags were found, but always verify registration, physical address, and business model before sending money.';
  let recommendation = 'This message looks relatively safe, but still verify the company with regulators and ask for official documents.';

  const highRiskCount = redFlags.length;

  if (
    highRiskCount >= 3 ||
    redFlags.some((f) =>
      ['Double your money language', 'Guaranteed profit or no risk mentioned', 'Pay registration fee first'].includes(f)
    )
  ) {
    riskLevel = 'Likely Scam';
    explanation = 'This message contains multiple serious warning signs commonly used in investment scams.';
    recommendation =
      'Do not send money until you verify the company, registration, physical address, and business model. This offer looks unsafe.';
  } else if (highRiskCount >= 2 || text.includes('3 days') || text.includes('5,000')) {
    riskLevel = 'Very Risky';
    explanation = 'This offer promises high returns in a very short time with pressure tactics.';
    recommendation =
      'Avoid this offer. Legitimate investments do not promise quick guaranteed returns. Report suspicious offers if needed.';
  } else if (highRiskCount >= 1) {
    riskLevel = 'Risky';
    explanation = 'Some warning signs were found. The offer may not be legitimate.';
    recommendation =
      'Be very careful. Ask for registered company details, visit their office, and never pay upfront fees without proof.';
  }

  return { riskLevel, redFlags, explanation, recommendation };
}
