export function translateScoreLabel(label) {
    const labels = {
        Healthy: "Sağlıklı",
        Stable: "Dengeli",
        Risky: "Riskli",
        Critical: "Kritik",
    };

    return labels[label] || label;
}

export function translateScoreDescription(description) {
    const descriptions = {
        "Your financial situation looks healthy. You have a strong balance between income, expenses, and savings.":
            "Finansal durumunuz sağlıklı görünüyor. Gelir, gider ve birikim arasında güçlü bir denge var.",
        "Your financial situation is stable, but there are areas that can be improved to increase your financial flexibility.":
            "Finansal durumunuz dengeli, ancak finansal esnekliğinizi artırmak için geliştirilebilecek alanlar var.",
        "Your financial situation has some risks. Spending, debt payments, or essential expenses should be reviewed carefully.":
            "Finansal durumunuzda bazı riskler var. Harcamalar, borç ödemeleri veya temel giderler dikkatlice gözden geçirilmeli.",
        "Your financial situation is critical. A clear budget plan and urgent expense control are recommended.":
            "Finansal durumunuz kritik seviyede. Net bir bütçe planı ve acil gider kontrolü önerilir.",
    };

    return descriptions[description] || description;
}