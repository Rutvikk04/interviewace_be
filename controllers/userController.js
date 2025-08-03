const Result = require('../models/Result');

exports.getUserDashboard = async (req, res) => {
    try {
        const userId = req.user.id; // assuming req.user is set via auth middleware

        const results = await Result.find({ user: userId }).sort({ submittedAt: -1 });
        if (!results.length) {
            return res.json({
                totalAttempts: 0,
                averagePercentage: 0,
                bestTech: null,
                lastAttempt: null,
                history: []
            });
        }

        const totalAttempts = results.length;
        const averagePercentage = (
            results.reduce((sum, r) => sum + r.percentage, 0) / totalAttempts
        ).toFixed(2);

        // Count per tech to find best performance
        const techStats = {};
        results.forEach(r => {
            if (!techStats[r.tech]) techStats[r.tech] = [];
            techStats[r.tech].push(r.percentage);
        });

        const bestTech = Object.entries(techStats).reduce((best, [tech, scores]) => {
            const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
            return avg > best.avg ? { tech, avg } : best;
        }, { tech: '', avg: 0 }).tech;

        const history = results.map(r => ({
            tech: r.tech,
            level: r.level,
            score: r.score,
            total: r.total,
            percentage: r.percentage,
            date: r.submittedAt
        }));

        res.status(200).json({
            totalAttempts,
            averagePercentage,
            bestTech,
            lastAttempt: results[0].submittedAt,
            history
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: 'Failed to load dashboard data' });
    }
};
