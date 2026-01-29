export class Question {
    constructor(id, type, content, options = null, correctAnswer = null, tags = [], score = 0) {
        this.id = id;
        this.type = type; // 'single', 'multiple', 'fill', 'judge', 'reading'
        this.content = content;
        this.options = options; // 选项数组
        this.correctAnswer = correctAnswer;
        this.tags = tags; // 标签数组
        this.score = score;
        this.userAnswer = null;
    }
}

export class ExamPaper {
    constructor() {
        this.id = Date.now().toString();
        this.title = '';
        this.questions = [];
        this.totalScore = 100;
        this.status = 'draft'; // draft, published
        this.validUntil = null;
        this.createdAt = new Date();
        this.categories = {
            single: { count: 0, totalScore: 0 },
            multiple: { count: 0, totalScore: 0 },
            fill: { count: 0, totalScore: 0 },
            judge: { count: 0, totalScore: 0 },
            reading: { count: 0, totalScore: 0 }
        };
    }

    calculateScores() {
        const totalQuestions = this.questions.length;
        if (totalQuestions === 0) return;

        const averageScore = this.totalScore / totalQuestions;
        this.questions.forEach(question => {
            question.score = averageScore;
        });
    }

    addQuestion(question) {
        this.questions.push(question);
        this.categories[question.type].count++;
        this.calculateScores();
    }

    removeQuestion(questionId) {
        const index = this.questions.findIndex(q => q.id === questionId);
        if (index !== -1) {
            const question = this.questions[index];
            this.categories[question.type].count--;
            this.questions.splice(index, 1);
            this.calculateScores();
        }
    }
}