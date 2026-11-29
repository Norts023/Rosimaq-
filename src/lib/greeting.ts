/** Saudação pela hora de São Paulo. Funções puras, testáveis. */

/** 5h–11h59: bom dia · 12h–17h59: boa tarde · 18h–4h59: boa noite. */
export function greetingForHour(hour: number): string {
  if (hour >= 5 && hour <= 11) return 'Bom dia!';
  if (hour >= 12 && hour <= 17) return 'Boa tarde!';
  return 'Boa noite!';
}

/** Hora (0–23) de um instante no fuso de São Paulo. */
export function saoPauloHour(date: Date): number {
  const hour = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    hour: 'numeric',
    hourCycle: 'h23',
  }).format(date);
  return Number(hour) % 24;
}
