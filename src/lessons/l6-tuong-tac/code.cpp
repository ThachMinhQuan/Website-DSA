// L6. Đỉnh núi (bài tương tác): dãy độ cao a_1..a_n tăng ngặt rồi giảm ngặt (đỉnh có thể ở đầu hoặc cuối), bị giấu.
// Mỗi câu hỏi "? i" được trả lời a_i. Tìm vị trí đỉnh, in "! p", dùng không quá 2·⌈log2 n⌉ câu hỏi.
// Để tự kiểm tra ở nhà, ta viết TRÌNH CHẤM GIẢ LẬP: đọc cả dãy từ tệp, hàm ask(i) in câu hỏi ra kết quả
// (như gửi cho trình chấm thật) rồi trả lời bằng a_i. Khi nộp bài tương tác thật, chỉ thay thân hàm ask.
// Chặt nhị phân theo hướng dốc: a_mid < a_mid+1 thì đỉnh ở bên phải mid, ngược lại ở mid hoặc bên trái. O(log n) câu hỏi.
#include <bits/stdc++.h>
using namespace std;

vector<long long> hidden;                                // chỉ trình chấm giả lập được nhìn

long long ask(int i) {
    cout << "? " << i << '\n';                           // @hoi
    // Bài tương tác thật: cout << "? " << i << endl;  (endl để đẩy câu hỏi đi ngay)
    //                     long long v; cin >> v; return v;
    return hidden[i];
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("DINHNUI.INP", "r")) {
        freopen("DINHNUI.INP", "r", stdin);
        freopen("DINHNUI.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    hidden.assign(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> hidden[i];

    int lo = 1, hi = n;                                  // đỉnh nằm trong [lo, hi]
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        long long x = ask(mid), y = ask(mid + 1);
        if (x < y) lo = mid + 1;                         // @so-sanh
        else hi = mid;                                   // @thu-hep
    }
    cout << "! " << lo << '\n';                          // @ket-luan
    return 0;
}
