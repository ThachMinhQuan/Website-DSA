// E21. Dãy con tăng ngặt có tổng lớn nhất. dp[i] = a[i] + max{ dp[j] : j < i, a[j] < a[i] } (max rỗng = 0).
// Vòng lặp j tốn O(n^2). Thay bằng cây Fenwick lưu max dp theo thứ hạng giá trị: hỏi max trên các hạng < hạng a[i].
#include <bits/stdc++.h>
using namespace std;

int m;
vector<long long> fw;  // fw[r] = max dp trên đoạn hạng (r - lowbit(r), r]

long long query(int r) {  // max dp trên các hạng 1..r
    long long best = 0;
    for (; r > 0; r -= r & -r) best = max(best, fw[r]);
    return best;
}

void update(int r, long long v) {  // hạng r có thêm giá trị v
    for (; r <= m; r += r & -r) fw[r] = max(fw[r], v);
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("TANGMAX.INP", "r")) {
        freopen("TANGMAX.INP", "r", stdin);
        freopen("TANGMAX.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    // nén giá trị: hạng 1..m theo thứ tự tăng
    vector<long long> vals(a.begin(), a.end());
    sort(vals.begin(), vals.end());
    vals.erase(unique(vals.begin(), vals.end()), vals.end());
    m = vals.size();
    fw.assign(m + 1, 0);
    long long ans = 0;  // long long: tổng tới 10^5 * 10^9
    for (int i = 0; i < n; i++) {
        int r = lower_bound(vals.begin(), vals.end(), a[i]) - vals.begin() + 1;
        // tăng ngặt: chỉ lấy các giá trị nhỏ hơn hẳn, tức hạng 1..r-1
        long long best = query(r - 1);                                    // @truy-van
        long long dp = a[i] + best;                                       // @tinh
        update(r, dp);                                                    // @cap-nhat
        ans = max(ans, dp);
    }
    cout << ans << '\n';                                                  // @in-kq
    return 0;
}
