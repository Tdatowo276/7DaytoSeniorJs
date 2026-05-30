
//Hoisting là thuật ngữ mô tả việc bạn có thể truy cập vào biến hoặc hàm trước khi
//  chúng được định nghĩa trong mã nguồn, cảm giác như chúng được "kéo lên đầu" file. 
// Nhưng thực chất, đó là do Giai đoạn 1 (Memory Creation) đã cấp bộ nhớ cho chúng trước khi code chạy!
// vi du voi hoisting

//TH1 voi Function Declaration
// sayHello(); // Kết quả: "Chào Đạt!" -> Chạy hoàn toàn bình thường!

// function sayHello() {
//     console.log("Chào Đạt!");
// }


//TH2 voi Var
// console.log(age); // Kết quả: undefined (Không bị crash app!)
// var age = 20;
// console.log(age); // Kết quả: 20


//TH3 voi const va let
// console.log(name); // Kết quả: Uncaught ReferenceError: Cannot access 'name' before initialization
// let name = "Đạt";




// bai test du doan output


// gd1 check va gan cho var gtri undefined
// var x = 10;// gan x = 10

// function testHoisting() {
//     console.log("Dòng 1:", x);

//     var x = 20;

//     console.log("Dòng 2:", x);
// }

// testHoisting();

// console.log("Dòng 3:", x);

// console.log("Dòng 4:", y);
// let y = 5;

// Bây giờ, hãy nhìn dòng thời gian chạy ngầm:
// 🌏 Giai đoạn 1: Quét Global Scope (Toàn cục)JS thấy var x: Cấp bộ nhớ cho x (Global),
//  gán x = undefined.JS thấy function testHoisting: 
//  Cấp bộ nhớ, bê nguyên ruột hàm lưu lại.JS 
//  thấy let y: Cấp bộ nhớ cho y, đánh nhãn <uninitialized> (nằm trong vùng TDZ).
//  🎬 Giai đoạn 2: Chạy Global Code (Từ trên xuống dưới)
//  Chạy đến dòng var x = 10; $\rightarrow$ Lúc này x (Global) mới chính thức thành 10
//  .Chạy đến dòng testHoisting(); $\rightarrow$ Hàm được gọi! JS lập tức 
//  tạo ra một Function Execution Context mới cho hàm này và thực hiện lại 2 giai đoạn bên trong hàm:
//  └── 📦 Bên trong hàm testHoisting khi vừa được gọi:
//  Giai đoạn 1 (Khởi tạo bên trong hàm): 
//  JS quét ruột hàm, thấy var x = 20;.
//   Nó nhận ra đây là một khai báo biến trùng tên ở cục bộ. 
//   Nó cấp một vùng nhớ hoàn toàn mới cho x (Local) và gán x = undefined. 
//   (Nó không nhìn thấy số 20 lúc này).
//   Giai đoạn 2 (Chạy code bên trong hàm):
//   Chạy Dòng 1: console.log("Dòng 1:", x); $\rightarrow$ Lúc này x cục bộ đang là gì?
//    Là undefined. Cho nên kết quả in ra là undefined chứ không phải 20.
//    Chạy đến dòng var x = 20; $\rightarrow$ Lúc này x cục bộ mới chính thức được gán bằng 20.
//    Chạy Dòng 2: console.log("Dòng 2:", x); $\rightarrow$ In ra 20 (Vì vừa được gán ở dòng trên).
//    Kết thúc hàm, vùng nhớ cục bộ của testHoisting bị xóa bỏ.
//    🌏 Tiếp tục quay lại Global Code:
//    Chạy Dòng 3: console.log("Dòng 3:", x); $\rightarrow$ 
//    Lúc này ta đang đứng ở Global Scope, biến x ở đây vẫn giữ nguyên giá trị ban đầu là 10 
//    (Nó không hề bị ảnh hưởng bởi biến x bên trong hàm).
//    Chạy Dòng 4: console.log("Dòng 4:", y); $\rightarrow$ Bạn đã đúng! y là let, 
//    dòng này cố tình gọi y trước khi khai báo, tức là va phải vùng chết tạm thời (TDZ) $\rightarrow$ Ăn lỗi ReferenceError và dừng chương trình.










// Example 2
var foo = 1;

function test() {
    foo();

    var foo = function () {
        console.log("Tôi là Function Expression");
    };

    function foo() {
        console.log("Tôi là Function Declaration");
    }
}

test();


//  [Thứ tự ưu tiên khi cấp phát bộ nhớ]
//    🥇 1. Function Declaration (Nạp cả ruột hàm)
//    🥈 2. Tham số của hàm (Nếu trong ngữ cảnh Function Execution)
//    🥉 3. Biến var (Chỉ gán undefined)
//    🚫 4. let / const (Bị nhốt trong TDZ - Không tham gia tranh chấp)

// Quy tắc số 2: Hàm sau đè hàm trước (Hàm Declaration trùng tên)
//Quy tắc số 3: let và const KHÔNG tham gia tranh chấp (Chúng đứng ngoài cuộc chiến)
// -> trong ham test khi thay var foo thi no se gan undefined nhung khi gap ham foo thi lap tuc ghi de len 
// va ket qua out put la I am Function Declaration

