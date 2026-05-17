import { useCallback, useEffect, useState } from "react";
import FormInput from "./FormInput";
import NotificationToast from "./NotificationToast";

function FinancialDataForm({ financialData, onUpdate, onReset }) {
    const [formData, setFormData] = useState(financialData);
    const [notification, setNotification] = useState(null);

    useEffect(() => {
        setFormData(financialData);
    }, [financialData]);

    const closeNotification = useCallback(() => {
        setNotification(null);
    }, []);

    function showNotification(type, title, message) {
        setNotification({
            type,
            title,
            message,
        });
    }

    function parseNumberValue(value) {
        if (value === "") {
            return "";
        }

        return Number(value);
    }

    function handleIncomeChange(event) {
        const { name, value } = event.target;

        closeNotification();

        setFormData((previousData) => ({
            ...previousData,
            income: {
                ...previousData.income,
                [name]: parseNumberValue(value),
            },
        }));
    }

    function handleExpenseChange(event) {
        const { name, value } = event.target;

        closeNotification();

        setFormData((previousData) => ({
            ...previousData,
            expenses: {
                ...previousData.expenses,
                [name]: parseNumberValue(value),
            },
        }));
    }

    function handleDebtChange(event) {
        const { name, value } = event.target;

        closeNotification();

        setFormData((previousData) => ({
            ...previousData,
            debt: {
                ...previousData.debt,
                [name]: parseNumberValue(value),
            },
        }));
    }

    function handleGoalChange(event) {
        const { name, value } = event.target;

        closeNotification();

        setFormData((previousData) => ({
            ...previousData,
            savingGoal: {
                ...previousData.savingGoal,
                [name]: name === "title" ? value : parseNumberValue(value),
            },
        }));
    }

    function hasEmptyNumericValue(objectToCheck) {
        return Object.values(objectToCheck).some((value) => value === "");
    }

    function hasNegativeValue(objectToCheck) {
        return Object.values(objectToCheck).some(
            (value) => typeof value === "number" && value < 0
        );
    }

    function validateForm() {
        const incomeHasEmptyValue = hasEmptyNumericValue(formData.income);
        const expensesHaveEmptyValue = hasEmptyNumericValue(formData.expenses);
        const debtHasEmptyValue = hasEmptyNumericValue(formData.debt);

        if (incomeHasEmptyValue || expensesHaveEmptyValue || debtHasEmptyValue) {
            return "Lütfen tüm finansal alanları doldurun.";
        }

        if (
            formData.savingGoal.title.trim() === "" ||
            formData.savingGoal.targetAmount === "" ||
            formData.savingGoal.currentSaving === "" ||
            formData.savingGoal.targetMonth === ""
        ) {
            return "Lütfen birikim hedefi alanlarını eksiksiz doldurun.";
        }

        if (
            hasNegativeValue(formData.income) ||
            hasNegativeValue(formData.expenses) ||
            hasNegativeValue(formData.debt) ||
            formData.savingGoal.targetAmount < 0 ||
            formData.savingGoal.currentSaving < 0
        ) {
            return "Finansal değerler negatif olamaz.";
        }

        if (formData.savingGoal.targetMonth <= 0) {
            return "Hedef süresi 0'dan büyük olmalıdır.";
        }

        const totalIncome =
            Number(formData.income.monthlySalary) +
            Number(formData.income.additionalIncome);

        if (totalIncome <= 0) {
            return "Toplam gelir 0'dan büyük olmalıdır.";
        }

        return "";
    }

    function handleSubmit(event) {
        event.preventDefault();

        const validationError = validateForm();

        if (validationError) {
            showNotification("error", "Form kontrolü başarısız", validationError);
            return;
        }

        onUpdate(formData);

        showNotification(
            "success",
            "Dashboard güncellendi",
            "Finansal veriler başarıyla kaydedildi ve tüm analizler yeniden hesaplandı."
        );
    }

    function handleResetRequest() {
        setNotification({
            type: "confirm",
            title: "Demo veriye dönülsün mü?",
            message:
                "Mevcut form verileriniz sıfırlanacak ve varsayılan demo veriler geri yüklenecek.",
        });
    }

    function handleConfirmReset() {
        onReset();

        showNotification(
            "success",
            "Demo veri yüklendi",
            "Varsayılan demo finansal verileri başarıyla geri yüklendi."
        );
    }

    function handleCancelReset() {
        showNotification(
            "info",
            "İşlem iptal edildi",
            "Mevcut finansal verileriniz korunmaya devam ediyor."
        );
    }

    return (
        <>
            <NotificationToast
                notification={notification}
                onClose={closeNotification}
                onConfirm={handleConfirmReset}
                onCancel={handleCancelReset}
            />

            <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl">
                <div className="mb-6">
                    <p className="text-sm font-semibold text-finwise-green">
                        Finansal Veri Girişi
                    </p>

                    <h3 className="mt-2 text-2xl font-bold text-white">
                        Aylık finansal verilerini güncelle
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-400">
                        Gelir, gider, borç ve birikim hedefi bilgilerini gir.
                        CepFinans AI bu değerlere göre dashboard'u anında günceller.
                    </p>
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-8">
                    <section>
                        <h4 className="mb-4 text-lg font-semibold text-white">
                            Gelir
                        </h4>

                        <div className="grid gap-4 md:grid-cols-2">
                            <FormInput
                                label="Aylık Maaş"
                                name="monthlySalary"
                                value={formData.income.monthlySalary}
                                onChange={handleIncomeChange}
                            />

                            <FormInput
                                label="Ek Gelir"
                                name="additionalIncome"
                                value={formData.income.additionalIncome}
                                onChange={handleIncomeChange}
                            />
                        </div>
                    </section>

                    <section>
                        <h4 className="mb-4 text-lg font-semibold text-white">
                            Giderler
                        </h4>

                        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                            <FormInput
                                label="Kira"
                                name="rent"
                                value={formData.expenses.rent}
                                onChange={handleExpenseChange}
                            />

                            <FormInput
                                label="Market"
                                name="groceries"
                                value={formData.expenses.groceries}
                                onChange={handleExpenseChange}
                            />

                            <FormInput
                                label="Ulaşım"
                                name="transportation"
                                value={formData.expenses.transportation}
                                onChange={handleExpenseChange}
                            />

                            <FormInput
                                label="Faturalar"
                                name="bills"
                                value={formData.expenses.bills}
                                onChange={handleExpenseChange}
                            />

                            <FormInput
                                label="Eğlence"
                                name="entertainment"
                                value={formData.expenses.entertainment}
                                onChange={handleExpenseChange}
                            />

                            <FormInput
                                label="Eğitim"
                                name="education"
                                value={formData.expenses.education}
                                onChange={handleExpenseChange}
                            />

                            <FormInput
                                label="Sağlık"
                                name="health"
                                value={formData.expenses.health}
                                onChange={handleExpenseChange}
                            />

                            <FormInput
                                label="Alışveriş"
                                name="shopping"
                                value={formData.expenses.shopping}
                                onChange={handleExpenseChange}
                            />

                            <FormInput
                                label="Diğer"
                                name="other"
                                value={formData.expenses.other}
                                onChange={handleExpenseChange}
                            />
                        </div>
                    </section>

                    <section>
                        <h4 className="mb-4 text-lg font-semibold text-white">
                            Borçlar
                        </h4>

                        <div className="grid gap-4 md:grid-cols-2">
                            <FormInput
                                label="Kredi Kartı Borcu"
                                name="creditCardDebt"
                                value={formData.debt.creditCardDebt}
                                onChange={handleDebtChange}
                            />

                            <FormInput
                                label="Kredi Borcu"
                                name="loanDebt"
                                value={formData.debt.loanDebt}
                                onChange={handleDebtChange}
                            />

                            <FormInput
                                label="Diğer Borç"
                                name="otherDebt"
                                value={formData.debt.otherDebt}
                                onChange={handleDebtChange}
                            />

                            <FormInput
                                label="Aylık Borç Ödemesi"
                                name="monthlyDebtPayment"
                                value={formData.debt.monthlyDebtPayment}
                                onChange={handleDebtChange}
                            />
                        </div>
                    </section>

                    <section>
                        <h4 className="mb-4 text-lg font-semibold text-white">
                            Birikim Hedefi
                        </h4>

                        <div className="grid gap-4 md:grid-cols-2">
                            <FormInput
                                label="Hedef Adı"
                                name="title"
                                type="text"
                                min={undefined}
                                step={undefined}
                                value={formData.savingGoal.title}
                                onChange={handleGoalChange}
                                placeholder="Örn: Acil durum fonu"
                            />

                            <FormInput
                                label="Hedef Tutar"
                                name="targetAmount"
                                value={formData.savingGoal.targetAmount}
                                onChange={handleGoalChange}
                            />

                            <FormInput
                                label="Mevcut Birikim"
                                name="currentSaving"
                                value={formData.savingGoal.currentSaving}
                                onChange={handleGoalChange}
                            />

                            <FormInput
                                label="Hedef Süresi"
                                name="targetMonth"
                                value={formData.savingGoal.targetMonth}
                                onChange={handleGoalChange}
                                min="1"
                            />
                        </div>
                    </section>

                    <div className="flex flex-wrap gap-4 border-t border-slate-800 pt-6">
                        <button
                            type="submit"
                            className="rounded-xl bg-finwise-green px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-green-500/20 transition hover:bg-green-400"
                        >
                            Dashboard’u Güncelle
                        </button>

                        <button
                            type="button"
                            onClick={handleResetRequest}
                            className="rounded-xl border border-slate-700 px-6 py-3 font-semibold text-slate-200 transition hover:border-red-400 hover:text-red-400"
                        >
                            Demo Veriye Dön
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}

export default FinancialDataForm;