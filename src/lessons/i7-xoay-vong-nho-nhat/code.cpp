// I7. Vòng hạt: cắt vòng tròn n hạt ở một chỗ để đọc theo chiều kim đồng hồ được xâu nhỏ nhất (thứ tự từ điển).
// Hai ứng viên i, j (vị trí bắt đầu) so từng ký tự thứ k. Gặp s[i+k] > s[j+k] thì mọi vị trí i, i+1, …, i+k
// đều thua (vị trí i+d thua j+d) nên i nhảy tới i+k+1; ngược lại thì j nhảy. Mỗi lần nhảy loại ít nhất
// k + 1 vị trí, mỗi vị trí bị loại một lần: tổng O(n). Đáp án là vị trí nhỏ nhất cho xâu nhỏ nhất.
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("VONGHAT.INP", "r")) {
        freopen("VONGHAT.INP", "r", stdin);
        freopen("VONGHAT.OUT", "w", stdout);
    }
    // @file-io-end
    string s;
    cin >> s;
    int n = s.size();
    int i = 0, j = 1, k = 0;
    while (i < n && j < n && k < n) {
        char a = s[(i + k) % n], b = s[(j + k) % n];
        if (a == b) {
            k++;                                       // @bang
        } else {
            if (a > b) i = i + k + 1;                  // @loai
            else j = j + k + 1;
            if (i == j) j++;
            k = 0;
        }
    }
    int start = min(i, j);
    cout << start + 1 << '\n';                         // @in
    cout << s.substr(start) + s.substr(0, start) << '\n';
    return 0;
}
