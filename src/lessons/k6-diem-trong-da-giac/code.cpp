// K6. Hồ nước: đa giác đơn n đỉnh và q điểm. Mỗi điểm nằm TRONG, NGOAI hay trên BIEN của hồ?
// Bắn tia ngang từ Q sang phải, đếm số cạnh tia cắt qua: lẻ là trong, chẵn là ngoài.
// Cạnh "vắt qua" đường y = qy theo quy tắc nửa mở (một đầu > qy, đầu kia ≤ qy) để đỉnh nằm trên tia chỉ tính một lần.
// Giao điểm nằm bên phải Q ⇔ Q ở bên trái cạnh hướng lên, hoặc bên phải cạnh hướng xuống: so dấu tích có hướng, không chia.
#include <bits/stdc++.h>
using namespace std;

int n;
vector<long long> x, y;

string locate(long long qx, long long qy) {
    bool in = false;
    for (int i = 0; i < n; i++) {
        int j = (i + 1) % n;
        long long cr = (x[j] - x[i]) * (qy - y[i]) - (y[j] - y[i]) * (qx - x[i]);   // tới 8·10^12
        if (cr == 0 && min(x[i], x[j]) <= qx && qx <= max(x[i], x[j]) &&
            min(y[i], y[j]) <= qy && qy <= max(y[i], y[j]))
            return "BIEN";                                                         // @bien
        if ((y[i] > qy) != (y[j] > qy) && (cr > 0) == (y[j] > y[i])) in = !in;      // @cat
    }
    return in ? "TRONG" : "NGOAI";                                                 // @dem
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("HONUOC.INP", "r")) {
        freopen("HONUOC.INP", "r", stdin);
        freopen("HONUOC.OUT", "w", stdout);
    }
    // @file-io-end
    int q;
    cin >> n >> q;
    x.resize(n), y.resize(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    while (q--) {
        long long qx, qy;
        cin >> qx >> qy;
        cout << locate(qx, qy) << '\n';                                            // @in
    }
    return 0;
}
