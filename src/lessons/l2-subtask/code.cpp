// L2. Ghép đôi: đếm số cặp i < j có a_i + a_j = S. Ba subtask, ba cách, chương trình tự chọn cách theo dữ liệu:
//   Cách 1 (subtask 1, n ≤ 2000): xét mọi cặp, O(n²).
//   Cách 2 (subtask 2, 0 ≤ a_i ≤ 10^6, 0 ≤ S ≤ 2·10^6): mảng đếm, O(n + giá trị lớn nhất).
//   Cách 3 (mọi subtask): sắp xếp rồi hai con trỏ, gom các giá trị bằng nhau, O(n log n).
// Số cặp tới 2·10^10 nên dùng long long.
#include <bits/stdc++.h>
using namespace std;

long long cach1(const vector<long long> &a, long long S) {
    long long ans = 0;
    int n = a.size();
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if (a[i] + a[j] == S) ans++;                 // @cach1
    return ans;
}

long long cach2(const vector<long long> &a, long long S) {
    vector<int> cnt(1000001, 0);
    long long ans = 0;
    for (long long x : a) {
        long long need = S - x;
        if (need >= 0 && need <= 1000000) ans += cnt[need]; // @cach2
        cnt[x]++;
    }
    return ans;
}

long long cach3(vector<long long> b, long long S) {
    sort(b.begin(), b.end());
    long long ans = 0;
    int l = 0, r = (int)b.size() - 1;
    while (l < r) {
        long long sum = b[l] + b[r];                     // @cach3
        if (sum < S) l++;
        else if (sum > S) r--;
        else if (b[l] == b[r]) {                         // cả đoạn [l, r] bằng nhau: chọn 2 trong m
            long long m = r - l + 1;
            ans += m * (m - 1) / 2;
            break;
        } else {
            long long cl = 1, cr = 1;
            while (b[l + cl] == b[l]) cl++;              // b[l] ≠ b[r] nên không chạy quá r
            while (b[r - cr] == b[r]) cr++;
            ans += cl * cr;
            l += cl;
            r -= cr;
        }
    }
    return ans;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("GHEPDOI.INP", "r")) {
        freopen("GHEPDOI.INP", "r", stdin);
        freopen("GHEPDOI.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    long long S;
    cin >> n >> S;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    bool small = true;                                   // dữ liệu có thuộc subtask 2 không
    for (long long x : a)
        if (x < 0 || x > 1000000) small = false;
    if (S < 0 || S > 2000000) small = false;
    long long ans;
    if (n <= 2000) ans = cach1(a, S);                    // @phan-loai
    else if (small) ans = cach2(a, S);
    else ans = cach3(a, S);
    cout << ans << '\n';                                 // @in
    return 0;
}
