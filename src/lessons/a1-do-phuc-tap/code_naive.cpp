// A1. Bản ngây thơ O(n^2), chỉ để đo thời gian so với bản nhanh
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, S;
    cin >> n >> S;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    long long ans = 0;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if (a[i] + a[j] == S) ans++;
    cout << ans << '\n';
    return 0;
}
