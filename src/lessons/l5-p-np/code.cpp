// L5. Chia quà: chia n món (n ≤ 20) thành hai nhóm sao cho chênh lệch tổng nhỏ nhất. Đây là bài NP-khó:
// chưa ai biết thuật toán đa thức theo n và số chữ số của giá trị. Ta làm hai việc:
//   1) Vét cạn chính xác: liệt kê tổng của mọi tập con chứa món 1 bằng cách "nhân đôi danh sách": O(2^n).
//   2) Tham lam gần đúng: xếp món từ nặng đến nhẹ, món nào cũng bỏ vào nhóm đang nhẹ hơn: O(n log n).
// In cả hai chênh lệch. Tổng tới 2·10^10 nên dùng long long.
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("CHIAQUA.INP", "r")) {
        freopen("CHIAQUA.INP", "r", stdin);
        freopen("CHIAQUA.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    vector<long long> a(n);
    long long total = 0;
    for (auto &x : a) cin >> x, total += x;

    // 1) vét cạn: món 1 luôn ở nhóm A (đổi tên hai nhóm không đổi chênh lệch)
    vector<long long> sums = {a[0]};
    for (int i = 1; i < n; i++) {
        size_t m = sums.size();
        for (size_t k = 0; k < m; k++) sums.push_back(sums[k] + a[i]);   // @nhan-doi
    }
    long long exact = LLONG_MAX;
    for (long long s : sums) exact = min(exact, llabs(total - 2 * s));  // @chon

    // 2) tham lam
    vector<long long> b = a;
    sort(b.rbegin(), b.rend());                                       // @sap-xep
    long long g1 = 0, g2 = 0;
    for (long long x : b) {
        if (g1 <= g2) g1 += x;                                        // @tham
        else g2 += x;
    }
    cout << exact << ' ' << llabs(g1 - g2) << '\n';                    // @in
    return 0;
}
