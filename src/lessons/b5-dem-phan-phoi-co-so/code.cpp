// B5. Sắp xếp theo cơ số (radix sort, LSD): 3 lượt đếm phân phối ổn định theo từng "chữ số" cơ số 1000
#include <bits/stdc++.h>
using namespace std;

// Một lượt đếm phân phối ổn định theo chữ số d(v) = (v / exp) % base
void countingPass(const vector<int>& a, vector<int>& out, int exp, int base) {
    vector<int> cnt(base + 1, 0);
    for (int v : a) cnt[(v / exp) % base + 1]++;                 // @dem
    for (int d = 0; d < base; d++) cnt[d + 1] += cnt[d];         // @cong-don
    // cnt[d] = số phần tử có chữ số nhỏ hơn d = vị trí đầu tiên của nhóm d
    for (int v : a) out[cnt[(v / exp) % base]++] = v;            // @dat
}

void radixSort(vector<int>& a) {
    vector<int> tmp(a.size());
    for (long long exp = 1; exp < 1000000000LL; exp *= 1000) {   // @luot
        countingPass(a, tmp, (int)exp, 1000);
        swap(a, tmp);                                            // @doi-mang
    }
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("COSO.INP", "r")) {
        freopen("COSO.INP", "r", stdin);
        freopen("COSO.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    radixSort(a);
    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? ' ' : '\n');  // @in-kq
    return 0;
}
