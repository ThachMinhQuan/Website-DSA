// E9. Cùng một bộ mệnh giá a_1..a_n:
//  (1) đếm số cách trả đúng S, mỗi mệnh giá dùng bao nhiêu lần cũng được, không kể thứ tự;
//  (2) mỗi tờ chỉ có một: đếm số tổng dương khác nhau trả được (bitset dịch và OR).
#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;
const int MAXSUM = 1000000;  // tổng các a_i không quá 100 * 10^4

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("DOITIEN2.INP", "r")) {
        freopen("DOITIEN2.INP", "r", stdin);
        freopen("DOITIEN2.OUT", "w", stdout);
    }
    // @file-io-end
    int n, S;
    cin >> n >> S;
    vector<int> a(n);
    for (int &x : a) cin >> x;

    // cnt[j] = số cách trả j bằng các mệnh giá đã xét; mệnh giá ở vòng ngoài nên không đếm hoán vị
    vector<long long> cnt(S + 1, 0);
    cnt[0] = 1;
    for (int x : a)
        // j tăng dần: cnt[j - x] đã tính cả x, nên x được dùng nhiều lần
        for (int j = x; j <= S; j++) cnt[j] = (cnt[j] + cnt[j - x]) % MOD;  // @dem

    // bit t của can bật <=> trả được đúng t bằng một tập con các tờ
    bitset<MAXSUM + 1> can;
    can[0] = 1;
    for (int x : a) can |= can << x;                                        // @dich

    cout << cnt[S] << '\n' << can.count() - 1 << '\n';                     // @in-kq
    return 0;
}
