"use client";

import { FormEvent, useMemo, useState } from "react";

type TransactionType = "income" | "expense";

type Transaction = {
  id: string;
  date: string;
  type: TransactionType;
  category: string;
  amount: number;
  note?: string;
};

const categoryOptions: Record<TransactionType, string[]> = {
  income: ["Зарплата", "Фриланс", "Пассивный доход", "Инвестиции"],
  expense: [
    "Жилье",
    "Продукты",
    "Транспорт",
    "Здоровье",
    "Образование",
    "Развлечения",
    "Инвестиции",
  ],
};

const initialTransactions: Transaction[] = [
  {
    id: "t1",
    date: "2024-03-05",
    type: "income",
    category: "Зарплата",
    amount: 210000,
    note: "Основной доход",
  },
  {
    id: "t2",
    date: "2024-03-12",
    type: "expense",
    category: "Жилье",
    amount: 45000,
    note: "Аренда",
  },
  {
    id: "t3",
    date: "2024-03-18",
    type: "expense",
    category: "Продукты",
    amount: 18500,
  },
  {
    id: "t4",
    date: "2024-03-21",
    type: "expense",
    category: "Инвестиции",
    amount: 25000,
    note: "Регулярный взнос",
  },
  {
    id: "t5",
    date: "2024-04-03",
    type: "income",
    category: "Фриланс",
    amount: 32000,
  },
  {
    id: "t6",
    date: "2024-04-05",
    type: "income",
    category: "Зарплата",
    amount: 210000,
  },
  {
    id: "t7",
    date: "2024-04-11",
    type: "expense",
    category: "Жилье",
    amount: 45000,
  },
  {
    id: "t8",
    date: "2024-04-18",
    type: "expense",
    category: "Продукты",
    amount: 20100,
  },
  {
    id: "t9",
    date: "2024-04-21",
    type: "expense",
    category: "Развлечения",
    amount: 9500,
  },
  {
    id: "t10",
    date: "2024-05-05",
    type: "income",
    category: "Зарплата",
    amount: 216000,
  },
  {
    id: "t11",
    date: "2024-05-14",
    type: "expense",
    category: "Жилье",
    amount: 45000,
  },
  {
    id: "t12",
    date: "2024-05-15",
    type: "expense",
    category: "Продукты",
    amount: 21550,
  },
  {
    id: "t13",
    date: "2024-05-19",
    type: "expense",
    category: "Здоровье",
    amount: 12800,
  },
  {
    id: "t14",
    date: "2024-05-25",
    type: "income",
    category: "Инвестиции",
    amount: 14500,
    note: "Дивиденды",
  },
  {
    id: "t15",
    date: "2024-06-04",
    type: "income",
    category: "Зарплата",
    amount: 218500,
  },
  {
    id: "t16",
    date: "2024-06-07",
    type: "expense",
    category: "Жилье",
    amount: 45000,
  },
  {
    id: "t17",
    date: "2024-06-11",
    type: "expense",
    category: "Продукты",
    amount: 20900,
  },
  {
    id: "t18",
    date: "2024-06-18",
    type: "expense",
    category: "Инвестиции",
    amount: 30000,
  },
  {
    id: "t19",
    date: "2024-06-23",
    type: "expense",
    category: "Развлечения",
    amount: 8200,
  },
  {
    id: "t20",
    date: "2024-07-04",
    type: "income",
    category: "Зарплата",
    amount: 222000,
  },
  {
    id: "t21",
    date: "2024-07-06",
    type: "expense",
    category: "Жилье",
    amount: 45500,
  },
  {
    id: "t22",
    date: "2024-07-16",
    type: "expense",
    category: "Здоровье",
    amount: 17800,
  },
  {
    id: "t23",
    date: "2024-07-21",
    type: "expense",
    category: "Продукты",
    amount: 21900,
  },
  {
    id: "t24",
    date: "2024-07-24",
    type: "income",
    category: "Фриланс",
    amount: 28000,
  },
  {
    id: "t25",
    date: "2024-08-03",
    type: "income",
    category: "Зарплата",
    amount: 223000,
  },
  {
    id: "t26",
    date: "2024-08-09",
    type: "expense",
    category: "Жилье",
    amount: 45500,
  },
  {
    id: "t27",
    date: "2024-08-12",
    type: "expense",
    category: "Образование",
    amount: 16000,
  },
  {
    id: "t28",
    date: "2024-08-16",
    type: "expense",
    category: "Продукты",
    amount: 21400,
  },
  {
    id: "t29",
    date: "2024-08-19",
    type: "expense",
    category: "Инвестиции",
    amount: 32000,
  },
  {
    id: "t30",
    date: "2024-08-27",
    type: "expense",
    category: "Развлечения",
    amount: 6800,
  },
];

const currency = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 0,
});

const monthFormatter = new Intl.DateTimeFormat("ru-RU", {
  month: "short",
});

function getMonthKey(date: string) {
  const instance = new Date(date);
  const year = instance.getFullYear();
  const month = `${instance.getMonth() + 1}`.padStart(2, "0");
  return `${year}-${month}`;
}

export default function Home() {
  const [transactions, setTransactions] = useState<Transaction[]>(
    initialTransactions
  );
  const [formData, setFormData] = useState({
    type: "income" as TransactionType,
    category: categoryOptions.income[0],
    date: new Date().toISOString().slice(0, 10),
    amount: "",
    note: "",
  });
  const [error, setError] = useState<string | null>(null);

  const totals = useMemo(() => {
    const income = transactions
      .filter((item) => item.type === "income")
      .reduce((acc, item) => acc + item.amount, 0);
    const expense = transactions
      .filter((item) => item.type === "expense")
      .reduce((acc, item) => acc + item.amount, 0);

    return {
      income,
      expense,
      balance: income - expense,
      savingsRate: income === 0 ? 0 : (income - expense) / income,
    };
  }, [transactions]);

  const monthlySummary = useMemo(() => {
    const accumulator = new Map<
      string,
      { income: number; expense: number; dates: string[] }
    >();

    transactions.forEach((transaction) => {
      const key = getMonthKey(transaction.date);
      if (!accumulator.has(key)) {
        accumulator.set(key, { income: 0, expense: 0, dates: [] });
      }
      const current = accumulator.get(key)!;
      if (transaction.type === "income") {
        current.income += transaction.amount;
      } else {
        current.expense += transaction.amount;
      }
      current.dates.push(transaction.date);
    });

    return Array.from(accumulator.entries())
      .sort(([a], [b]) => (a > b ? 1 : -1))
      .map(([key, value]) => {
        const formattedLabel = (() => {
          const [year, month] = key.split("-").map(Number);
          const date = new Date(year, (month ?? 1) - 1, 1);
          return `${monthFormatter.format(date)} ${date.getFullYear()}`;
        })();

        return {
          key,
          label: formattedLabel,
          income: value.income,
          expense: value.expense,
          net: value.income - value.expense,
        };
      });
  }, [transactions]);

  const expenseByCategory = useMemo(() => {
    const accumulator = new Map<string, number>();
    transactions
      .filter((transaction) => transaction.type === "expense")
      .forEach((transaction) => {
        accumulator.set(
          transaction.category,
          (accumulator.get(transaction.category) ?? 0) + transaction.amount
        );
      });

    return Array.from(accumulator.entries())
      .map(([category, amount]) => ({ category, amount }))
      .sort((a, b) => b.amount - a.amount);
  }, [transactions]);

  const averageMonthlyNet = useMemo(() => {
    if (!monthlySummary.length) {
      return 0;
    }
    const totalNet = monthlySummary.reduce((sum, month) => sum + month.net, 0);
    return totalNet / monthlySummary.length;
  }, [monthlySummary]);

  const bestMonth = useMemo(() => {
    return monthlySummary.reduce((best, month) => {
      if (!best || month.net > best.net) {
        return month;
      }
      return best;
    }, monthlySummary[0]);
  }, [monthlySummary]);

  const worstMonth = useMemo(() => {
    return monthlySummary.reduce((worst, month) => {
      if (!worst || month.net < worst.net) {
        return month;
      }
      return worst;
    }, monthlySummary[0]);
  }, [monthlySummary]);

  const emergencyFundTarget = useMemo(() => {
    const monthlyExpensesAverage =
      monthlySummary.reduce((sum, month) => sum + month.expense, 0) /
      Math.max(monthlySummary.length, 1);
    return monthlyExpensesAverage * 3;
  }, [monthlySummary]);

  const topExpenseCategory = expenseByCategory[0];

  const recentTransactions = useMemo(() => {
    return [...transactions]
      .sort((a, b) => (a.date < b.date ? 1 : -1))
      .slice(0, 6);
  }, [transactions]);

  const insights = useMemo(() => {
    const result: string[] = [];
    if (totals.savingsRate > 0) {
      result.push(
        `Уровень сбережений ${Math.round(totals.savingsRate * 100)}% — удерживайте его выше 20%, чтобы ускорить рост капитала.`
      );
    } else {
      result.push(
        "Расходы превышают доходы — пересмотрите переменные категории, чтобы вернуться к положительному балансу."
      );
    }

    if (topExpenseCategory) {
      result.push(
        `Самая затратная категория — ${topExpenseCategory.category} (${currency.format(topExpenseCategory.amount)}). Ограничьте её до 30% от дохода.`
      );
    }

    if (averageMonthlyNet > 0) {
      result.push(
        `Средний ежемесячный прирост капитала ${currency.format(
          averageMonthlyNet
        )}. Направляйте минимум половину в инвестиции.`
      );
    }

    result.push(
      `Резерв безопасности: рекомендовано ${currency.format(
        emergencyFundTarget
      )} (три месяца базовых расходов).`
    );

    return result;
  }, [
    totals.savingsRate,
    topExpenseCategory,
    averageMonthlyNet,
    emergencyFundTarget,
  ]);

  const chartGeometry = useMemo(() => {
    if (!monthlySummary.length) {
      return { income: "", expense: "", maxValue: 0 };
    }

    const width = 520;
    const height = 220;
    const maxValue = Math.max(
      ...monthlySummary.map((item) => Math.max(item.income, item.expense)),
      1
    );

    const points = (selector: (item: (typeof monthlySummary)[number]) => number) => {
      return monthlySummary
        .map((item, index) => {
          const progress =
            monthlySummary.length === 1
              ? 0.5
              : index / (monthlySummary.length - 1);
          const x = progress * width;
          const value = selector(item);
          const y = height - (value / maxValue) * height;
          return `${x.toFixed(2)},${y.toFixed(2)}`;
        })
        .join(" ");
    };

    return {
      income: points((item) => item.income),
      expense: points((item) => item.expense),
      width,
      height,
      maxValue,
    };
  }, [monthlySummary]);

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const parsedAmount = Number(formData.amount);
    if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      setError("Введите сумму больше нуля");
      return;
    }

    if (!formData.date) {
      setError("Укажите дату операции");
      return;
    }

    const newTransaction: Transaction = {
      id: crypto.randomUUID(),
      type: formData.type,
      category: formData.category,
      date: formData.date,
      amount: Math.round(parsedAmount),
      note: formData.note || undefined,
    };

    setTransactions((prev) => [newTransaction, ...prev]);
    setFormData((prev) => ({
      ...prev,
      amount: "",
      note: "",
    }));
    setError(null);
  };

  const activeCategories = categoryOptions[formData.type];

  return (
    <div className="min-h-screen bg-black text-white">
      <main className="mx-auto flex max-w-6xl flex-col gap-16 px-6 py-16 sm:px-10">
        <header className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1 text-xs font-medium uppercase tracking-[0.3em] text-white/70">
              Финансовая грамотность
            </span>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
              Баланс — единая панель доходов, расходов и стратегий роста
            </h1>
            <p className="text-sm text-white/60 sm:text-base">
              Отслеживайте финансовые потоки, контролируйте расходы и
              получайте персональные подсказки на основе реальных данных.
            </p>
          </div>
          <div className="space-y-2 text-right text-xs text-white/50">
            <p>Обновлено: {new Date().toLocaleDateString("ru-RU")}</p>
            <p>Данные сохраняются локально и не отправляются на сервер</p>
          </div>
        </header>

        <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6 rounded-3xl border border-white/10 bg-black/40 p-8 shadow-[0_0_60px_rgba(255,255,255,0.05)]">
            <div className="flex flex-wrap items-center gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">
                  Доход
                </p>
                <p className="text-2xl font-semibold">
                  {currency.format(totals.income)}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">
                  Расходы
                </p>
                <p className="text-2xl font-semibold text-white/80">
                  {currency.format(totals.expense)}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">
                  Баланс
                </p>
                <p
                  className={`text-2xl font-semibold ${
                    totals.balance >= 0 ? "text-white" : "text-white/60"
                  }`}
                >
                  {currency.format(totals.balance)}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">
                  Сбережения
                </p>
                <p className="text-2xl font-semibold">
                  {Math.round(totals.savingsRate * 100)}%
                </p>
              </div>
            </div>

            <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            <form
              onSubmit={handleFormSubmit}
              className="grid gap-5 md:grid-cols-2"
            >
              <div className="space-y-3">
                <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-white/40">
                  Тип операции
                  <div className="flex rounded-full border border-white/20 bg-black/30 p-1 text-sm">
                    {["income", "expense"].map((typeOption) => (
                      <button
                        key={typeOption}
                        type="button"
                        onClick={() =>
                          setFormData((prev) => ({
                            ...prev,
                            type: typeOption as TransactionType,
                            category:
                              categoryOptions[typeOption as TransactionType][0],
                          }))
                        }
                        className={`flex-1 rounded-full px-4 py-2 transition ${
                          formData.type === typeOption
                            ? "bg-white text-black"
                            : "text-white/70"
                        }`}
                      >
                        {typeOption === "income" ? "Доход" : "Расход"}
                      </button>
                    ))}
                  </div>
                </label>
                <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-white/40">
                  Категория
                  <select
                    value={formData.category}
                    onChange={(event) =>
                      setFormData((prev) => ({
                        ...prev,
                        category: event.target.value,
                      }))
                    }
                    className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white focus:border-white focus:outline-none"
                  >
                    {activeCategories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-white/40">
                  Дата
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(event) =>
                      setFormData((prev) => ({
                        ...prev,
                        date: event.target.value,
                      }))
                    }
                    className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white focus:border-white focus:outline-none"
                  />
                </label>
              </div>
              <div className="space-y-3">
                <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-white/40">
                  Сумма
                  <input
                    type="number"
                    inputMode="numeric"
                    placeholder="0"
                    value={formData.amount}
                    onChange={(event) =>
                      setFormData((prev) => ({
                        ...prev,
                        amount: event.target.value,
                      }))
                    }
                    className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white focus:border-white focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-white/40">
                  Комментарий
                  <textarea
                    rows={3}
                    value={formData.note}
                    onChange={(event) =>
                      setFormData((prev) => ({
                        ...prev,
                        note: event.target.value,
                      }))
                    }
                    className="min-h-[72px] rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white focus:border-white focus:outline-none"
                    placeholder="Что важно помнить об операции"
                  />
                </label>
                {error && (
                  <p className="rounded-xl border border-white/20 bg-black/60 px-4 py-3 text-xs text-white/70">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  className="w-full rounded-full border border-white bg-white px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-black transition hover:-translate-y-0.5 hover:bg-white/80"
                >
                  Добавить
                </button>
              </div>
            </form>
          </div>

          <div className="space-y-6 rounded-3xl border border-white/10 bg-black/50 p-8 shadow-[0_0_60px_rgba(255,255,255,0.04)]">
            <h2 className="text-sm uppercase tracking-[0.3em] text-white/40">
              Финансовые подсказки
            </h2>
            <ul className="space-y-4 text-sm text-white/70">
              {insights.map((insight, index) => (
                <li
                  key={index}
                  className="rounded-2xl border border-white/10 bg-black/40 px-4 py-4"
                >
                  {insight}
                </li>
              ))}
            </ul>
            <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <div className="space-y-3 text-xs text-white/50">
              <p>
                • Правило 50/30/20: направляйте 20% дохода в сбережения и
                инвестиции.
              </p>
              <p>
                • Расходы на жилье рекомендуют держать в пределах 30% от
                совокупного дохода.
              </p>
              <p>
                • Резерв безопасности ≥ 3 месяцев обязательных платежей.
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6 rounded-3xl border border-white/10 bg-black/40 p-8">
            <div className="flex items-center justify-between">
              <h2 className="text-sm uppercase tracking-[0.3em] text-white/40">
                Динамика доходов и расходов
              </h2>
              <p className="text-xs text-white/50">
                Период: {monthlySummary[0]?.label ?? "—"} — {" "}
                {monthlySummary[monthlySummary.length - 1]?.label ?? "—"}
              </p>
            </div>
            <div className="space-y-3">
              <div className="relative">
                <svg
                  viewBox={`0 0 ${chartGeometry.width ?? 520} ${
                    chartGeometry.height ?? 220
                  }`}
                  className="h-56 w-full overflow-visible"
                >
                  <defs>
                    <linearGradient id="incomeGradient" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="rgba(255,255,255,0.5)" />
                      <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                    </linearGradient>
                    <linearGradient id="expenseGradient" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="rgba(255,255,255,0.3)" />
                      <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                    </linearGradient>
                  </defs>
                  <polyline
                    points={chartGeometry.expense}
                    fill="none"
                    stroke="rgba(255,255,255,0.25)"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <polyline
                    points={chartGeometry.income}
                    fill="none"
                    stroke="rgba(255,255,255,0.8)"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-b from-white/10 via-transparent to-transparent blur-2xl" />
              </div>
              <div className="flex flex-wrap items-center gap-5 text-xs uppercase tracking-[0.3em] text-white/50">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-6 rounded-full bg-white" /> Доход
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-2 w-6 rounded-full bg-white/40" /> Расход
                </span>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">
                  Лучший месяц
                </p>
                <p className="mt-2 text-sm text-white/60">
                  {bestMonth?.label ?? "—"}
                </p>
                <p className="text-lg font-semibold">
                  {bestMonth ? currency.format(bestMonth.net) : "—"}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">
                  Слабый месяц
                </p>
                <p className="mt-2 text-sm text-white/60">
                  {worstMonth?.label ?? "—"}
                </p>
                <p className="text-lg font-semibold">
                  {worstMonth ? currency.format(worstMonth.net) : "—"}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">
                  Средний прирост
                </p>
                <p className="mt-2 text-sm text-white/60">За период</p>
                <p className="text-lg font-semibold">
                  {currency.format(averageMonthlyNet)}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6 rounded-3xl border border-white/10 bg-black/40 p-8">
            <h2 className="text-sm uppercase tracking-[0.3em] text-white/40">
              Расходы по категориям
            </h2>
            <div className="space-y-4">
              {expenseByCategory.map((item) => {
                const proportion = totals.expense
                  ? item.amount / totals.expense
                  : 0;
                return (
                  <div key={item.category} className="space-y-1">
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-white/50">
                      <span>{item.category}</span>
                      <span>{Math.round(proportion * 100)}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full border border-white/10 bg-white/10">
                      <div
                        className="h-full bg-white"
                        style={{ width: `${proportion * 100}%` }}
                      />
                    </div>
                    <p className="text-sm text-white/70">
                      {currency.format(item.amount)}
                    </p>
                  </div>
                );
              })}
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/40 p-5 text-xs text-white/60">
              Стратегия: удерживайте обязательные расходы (жилье, питание,
              транспорт) ниже 60% от общего дохода. Остальное распределяйте
              между инвестициями и целевыми накоплениями.
            </div>
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-black/40 p-8">
            <h2 className="text-sm uppercase tracking-[0.3em] text-white/40">
              Помесячный кассовый поток
            </h2>
            <ul className="mt-6 divide-y divide-white/10 text-sm">
              {monthlySummary.map((month) => (
                <li
                  key={month.key}
                  className="flex items-center justify-between gap-4 py-4"
                >
                  <div className="space-y-1">
                    <p className="text-xs uppercase tracking-[0.3em] text-white/40">
                      {month.label}
                    </p>
                    <div className="flex flex-wrap gap-4 text-xs text-white/60">
                      <span>
                        Доход {currency.format(month.income)}
                      </span>
                      <span>
                        Расход {currency.format(month.expense)}
                      </span>
                    </div>
                  </div>
                  <p
                    className={`text-lg font-semibold ${
                      month.net >= 0 ? "text-white" : "text-white/60"
                    }`}
                  >
                    {currency.format(month.net)}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6 rounded-3xl border border-white/10 bg-black/40 p-8">
            <h2 className="text-sm uppercase tracking-[0.3em] text-white/40">
              Недавние операции
            </h2>
            <ul className="mt-6 space-y-3 text-sm">
              {recentTransactions.map((transaction) => (
                <li
                  key={transaction.id}
                  className="flex items-start justify-between gap-4 rounded-2xl border border-white/10 bg-black/50 px-4 py-4"
                >
                  <div className="space-y-1">
                    <p className="text-xs uppercase tracking-[0.3em] text-white/40">
                      {new Date(transaction.date).toLocaleDateString("ru-RU")}
                    </p>
                    <p className="font-medium text-white">
                      {transaction.category}
                    </p>
                    {transaction.note && (
                      <p className="text-xs text-white/60">{transaction.note}</p>
                    )}
                  </div>
                  <p
                    className={`text-base font-semibold ${
                      transaction.type === "income"
                        ? "text-white"
                        : "text-white/60"
                    }`}
                  >
                    {transaction.type === "expense" ? "-" : "+"}
                    {currency.format(transaction.amount)}
                  </p>
                </li>
              ))}
            </ul>
            <div className="rounded-2xl border border-white/10 bg-black/40 p-5 text-xs text-white/60">
              Ведите журнал расходов ежедневно — это помогает фиксировать
              импульсные траты и находить точки оптимизации бюджета.
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
