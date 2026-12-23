// I2. Tìm mẫu: đếm và liệt kê mọi vị trí mẫu P xuất hiện trong chuỗi gen T (được phép chồng lên nhau).
// Cách trực tiếp: đặt P ở từng vị trí i = 0..n − m, so từng ký tự từ trái sang; lệch thì dừng sớm,
// so hết m ký tự thì ghi vị trí i + 1. Trường hợp xấu nhất O(n · m) (ví dụ T = aaaa…, P = aa…ab).
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("TIMMAU.INP", "r")) {
        freopen("TIMMAU.INP", "r", stdin);
        freopen("TIMMAU.OUT", "w", stdout);
    }
    // @file-io-end
    string t, p;
    cin >> t >> p;
    int n = t.size(), m = p.size();
    vector<int> pos;
    for (int i = 0; i + m <= n; i++) {
        int j = 0;                                     // @dat
        while (j < m && t[i + j] == p[j]) j++;         // @so
        if (j == m) pos.push_back(i + 1);              // @khop
    }
    cout << pos.size() << '\n';                        // @in
    if (!pos.empty()) {
        for (size_t k = 0; k < pos.size(); k++) cout << pos[k] << (k + 1 < pos.size() ? ' ' : '\n');
    }
    return 0;
}
