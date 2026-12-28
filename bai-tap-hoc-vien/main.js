// Bài tập – Bảng điểm học viên: lớp Student và biểu đồ cột trên Canvas
const MAX_STUDENTS = 8;
const MAX_SCORE = 10;
const BAR_WIDTH = 40;
const BAR_GAP = 20;
const CHART_LEFT = 20;
const CHART_BOTTOM = 220;    // toạ độ y của trục ngang
const PIXELS_PER_POINT = 18; // 10 điểm = 180 pixel
class Student {
    #scores = [];
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    addScore(score) {
        if (Number.isNaN(score) || score < 0 || score > MAX_SCORE) {
            return false;
        }
        this.#scores.push(score);
        return true;
    }
    getScores() {
        return this.#scores.concat();
    }
    getAverage() {
        if (this.#scores.length === 0) {
            return 0;
        }
        let total = 0;
        for (const score of this.#scores) {
            total += score;
        }
        return Math.round(total / this.#scores.length * 100) / 100;
    }
    getRank() {
        if (this.#scores.length === 0) {
            return "Chưa có điểm";
        }
        const average = this.getAverage();
        if (average >= 8) {
            return "Giỏi";
        }
        if (average >= 6.5) {
            return "Khá";
        }
        if (average >= 5) {
            return "Trung bình";
        }
        return "Yếu";
    }
    draw(ctx, index) {
        const x = CHART_LEFT + index * (BAR_WIDTH + BAR_GAP);
        const height = this.getAverage() * PIXELS_PER_POINT;
        ctx.fillStyle = this.getAverage() >= 5 ? "#2B2A84" : "#F26B2A";
        ctx.fillRect(x, CHART_BOTTOM - height, BAR_WIDTH, height);
        ctx.fillStyle = "#000000";
        ctx.font = "12px Arial";
        ctx.fillText(String(this.getAverage()), x + 4, CHART_BOTTOM - height - 5);
        ctx.fillText(this.name, x, CHART_BOTTOM + 18);
    }
}
const studentIdInput = document.getElementById("student-id");
const studentNameInput = document.getElementById("student-name");
const scoreIdInput = document.getElementById("score-id");
const scoreInput = document.getElementById("score");
const addStudentButton = document.getElementById("btn-add-student");
const addScoreButton = document.getElementById("btn-add-score");
const canvas = document.getElementById("chart");
const ctx = canvas.getContext("2d");
const resultElement = document.getElementById("result");
const students = [];
// Trả về học viên có mã id, hoặc null nếu không có
function findStudent(id) {
    for (const student of students) {
        if (student.id === id) {
            return student;
        }
    }
    return null;
}
function drawChart() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, CHART_BOTTOM, canvas.width, 1);   // trục ngang
    for (let i = 0; i < students.length; i++) {
        students[i].draw(ctx, i);
    }
}
function showReport(message) {
    let text = message;
    for (const student of students) {
        const scores = student.getScores();
        text += "\n" + student.id + " – " + student.name + ": " +
            (scores.length === 0 ? "(chưa có điểm)" : scores.join(", ")) +
            " → TB " + student.getAverage() + " – " + student.getRank();
    }
    resultElement.textContent = text;
    drawChart();
}
addStudentButton.addEventListener("click", function () {
    const id = studentIdInput.value.trim().toUpperCase();
    const name = studentNameInput.value.trim();
    if (id === "" || name === "") {
        showReport("Vui lòng nhập mã và họ tên học viên.");
    } else if (findStudent(id) !== null) {
        showReport("Mã " + id + " đã tồn tại.");
    } else if (students.length >= MAX_STUDENTS) {
        showReport("Biểu đồ chỉ chứa tối đa " + MAX_STUDENTS + " học viên.");
    } else {
        students.push(new Student(id, name));
        showReport("Đã thêm học viên " + name + ".");
    }
});
addScoreButton.addEventListener("click", function () {
    const student = findStudent(scoreIdInput.value.trim().toUpperCase());
    const score = scoreInput.value === "" ? NaN : Number(scoreInput.value);
    if (student === null) {
        showReport("Không tìm thấy học viên có mã này.");
    } else if (student.addScore(score)) {
        showReport("Đã thêm điểm " + score + " cho " + student.name + ".");
    } else {
        showReport("Điểm phải là số từ 0 đến " + MAX_SCORE + ".");
    }
});
showReport("Chưa có học viên nào.");