// E18. Xâu nhị phân độ dài n "tốt" nếu không có hai chữ số 1 đứng liền nhau.
// In số xâu tốt và xâu tốt thứ k theo thứ tự từ điển (-1 nếu không có).
// c[m] = số xâu tốt độ dài m. Xây xâu từ trái sang: nếu đặt 0 còn c[...] xâu, k nằm trong nhóm đó thì đặt 0,
// không thì trừ k đi rồi đặt 1.
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("THUK.INP", "r")) {
        freopen("THUK.INP", "r", stdin);
        freopen("THUK.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    long long k;
    cin >> n >> k;
    // c[85] khoảng 6,8 * 10^17 vẫn vừa long long
    vector<long long> c(n + 1);
    c[0] = 1;
    if (n >= 1) c[1] = 2;
    for (int m = 2; m <= n; m++) c[m] = c[m - 1] + c[m - 2];               // @dem
    cout << c[n] << '\n';
    if (k > c[n]) {
        cout << -1 << '\n';
        return 0;
    }
    string s;
    bool prevOne = false;
    for (int pos = 0; pos < n; pos++) {
        if (prevOne) {
            // vừa đặt 1 thì bắt buộc đặt 0, số xâu còn lại không đổi
            s += '0';
            prevOne = false;                                              // @ep-0
            continue;
        }
        long long zero = c[n - pos - 1];  // số xâu tốt bắt đầu bằng tiền tố hiện tại + '0'
        if (k <= zero) {
            s += '0';                                                     // @chon-0
        } else {
            // bỏ qua cả nhóm bắt đầu bằng '0', tìm tiếp trong nhóm '1'
            k -= zero;
            s += '1';
            prevOne = true;                                               // @chon-1
        }
    }
    cout << s << '\n';                                                    // @in-kq
    return 0;
}
