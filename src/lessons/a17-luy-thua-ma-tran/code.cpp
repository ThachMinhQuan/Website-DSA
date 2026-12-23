// A17. Dãy truy hồi tuyến tính bậc k bằng lũy thừa ma trận:
// a[n] = c1*a[n-1] + c2*a[n-2] + ... + ck*a[n-k] (mod 10^9 + 7), n tới 10^18
#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;
typedef vector<vector<long long>> Mat;

// C = A * B: ô (i, j) là hàng i của A nhân với cột j của B
Mat mul(const Mat& A, const Mat& B) {
    int k = A.size();
    Mat C(k, vector<long long>(k, 0));
    for (int i = 0; i < k; i++)
        for (int j = 0; j < k; j++) {
            long long s = 0;
            for (int t = 0; t < k; t++) s = (s + A[i][t] * B[t][j]) % MOD;
            C[i][j] = s;                                     // @nhan-o
        }
    return C;
}

// Lũy thừa nhanh (bài A9), thay phép nhân số bằng phép nhân ma trận
Mat power(Mat base, long long e) {
    int k = base.size();
    Mat res(k, vector<long long>(k, 0));
    for (int i = 0; i < k; i++) res[i][i] = 1;               // @don-vi
    while (e > 0) {                                          // @vong
        if (e & 1) res = mul(res, base);                     // @nhan-res
        base = mul(base, base);                              // @binh-phuong
        e >>= 1;
    }
    return res;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("MATRAN.INP", "r")) {
        freopen("MATRAN.INP", "r", stdin);
        freopen("MATRAN.OUT", "w", stdout);
    }
    // @file-io-end
    int k, q;
    cin >> k;
    vector<long long> c(k), a(k);
    for (auto& x : c) cin >> x;
    for (auto& x : a) cin >> x;
    // Ma trận chuyển T: (a[m], a[m-1], ..., a[m-k+1]) = T * (a[m-1], ..., a[m-k])
    Mat T(k, vector<long long>(k, 0));
    for (int j = 0; j < k; j++) T[0][j] = c[j];
    for (int i = 1; i < k; i++) T[i][i - 1] = 1;             // @dung-ma-tran
    cin >> q;
    while (q--) {
        long long n;
        cin >> n;
        if (n < k) { cout << a[n] << '\n'; continue; }
        Mat P = power(T, n - k + 1);
        long long ans = 0;  // a[n] = hàng 0 của P nhân với (a[k-1], ..., a[0])
        for (int j = 0; j < k; j++) ans = (ans + P[0][j] * a[k - 1 - j]) % MOD;
        cout << ans << '\n';                                 // @tra-loi
    }
    return 0;
}
