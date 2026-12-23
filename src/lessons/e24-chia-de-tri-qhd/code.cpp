// E24. Chia n việc thành đúng k ca liên tiếp; ca gồm việc l..r tốn (r - l + 1) * (a_l + ... + a_r).
// dp[t][i] = min_{j<i} dp[t-1][j] + cost(j+1, i). Điểm cắt tốt nhất opt(i) không giảm theo i,
// nên tính dp[t][mid] trước, rồi nửa trái chỉ thử j <= opt(mid), nửa phải chỉ thử j >= opt(mid).
// Mỗi tầng đệ quy thử tổng cộng O(n) điểm cắt: O(k * n log n).
#include <bits/stdc++.h>
using namespace std;

int n, k;
vector<long long> P, prv, cur;  // long long: cost tới 5000 * 5*10^9

long long cost(int l, int r) { return (long long)(r - l + 1) * (P[r] - P[l - 1]); }

// tính cur[l..r], biết điểm cắt tối ưu của chúng nằm trong [optl, optr]
void compute(int l, int r, int optl, int optr) {
    if (l > r) return;
    int mid = (l + r) / 2;                                  // @giua
    long long best = LLONG_MAX;
    int opt = optl;
    for (int j = optl; j <= min(mid - 1, optr); j++) {
        long long val = prv[j] + cost(j + 1, mid);          // @thu
        if (val < best) best = val, opt = j;
    }
    cur[mid] = best;                                        // @ghi
    compute(l, mid - 1, optl, opt);
    compute(mid + 1, r, opt, optr);
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("CHIACA.INP", "r")) {
        freopen("CHIACA.INP", "r", stdin);
        freopen("CHIACA.OUT", "w", stdout);
    }
    // @file-io-end
    cin >> n >> k;
    P.assign(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        long long a;
        cin >> a;
        P[i] = P[i - 1] + a;
    }
    prv.assign(n + 1, 0);
    cur.assign(n + 1, 0);
    for (int i = 1; i <= n; i++) prv[i] = cost(1, i);      // @mot-ca
    for (int t = 2; t <= k; t++) {
        // ca thứ t: i chạy t..n, điểm cắt j chạy t-1..n-1 (mỗi ca trước có ít nhất 1 việc)
        compute(t, n, t - 1, n - 1);                        // @tang
        swap(prv, cur);
    }
    cout << prv[n] << '\n';                                 // @in-kq
    return 0;
}
