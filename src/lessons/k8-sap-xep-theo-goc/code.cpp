// K8. Radar: đài ở gốc toạ độ, tia quét quay ngược chiều kim đồng hồ bắt đầu từ hướng +x.
// In chỉ số các mục tiêu theo thứ tự bị quét: góc cực tăng dần trong [0°, 360°); cùng góc thì gần trước; trùng hẳn thì chỉ số nhỏ trước.
// So sánh chính xác: chia mặt phẳng làm hai nửa (nửa trên gồm cả tia +x, nửa dưới gồm cả tia −x), cùng nửa thì so bằng tích có hướng.
#include <bits/stdc++.h>
using namespace std;

struct Target {
    long long x, y;
    int id;
};

// 0: góc trong [0°, 180°), 1: góc trong [180°, 360°)
int half(const Target &p) { return (p.y < 0 || (p.y == 0 && p.x < 0)) ? 1 : 0; }

bool before(const Target &a, const Target &b) {
    int ha = half(a), hb = half(b);
    if (ha != hb) return ha < hb;                                  // @nua
    long long cr = a.x * b.y - a.y * b.x;                          // @so-sanh
    if (cr != 0) return cr > 0;                                    // b nằm bên trái a: a bị quét trước
    long long da = a.x * a.x + a.y * a.y, db = b.x * b.x + b.y * b.y;  // @gan
    if (da != db) return da < db;
    return a.id < b.id;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("RADAR.INP", "r")) {
        freopen("RADAR.INP", "r", stdin);
        freopen("RADAR.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    vector<Target> t(n);
    for (int i = 0; i < n; i++) {
        cin >> t[i].x >> t[i].y;
        t[i].id = i + 1;
    }
    sort(t.begin(), t.end(), before);
    for (int i = 0; i < n; i++) cout << t[i].id << (i + 1 < n ? ' ' : '\n');   // @in
    return 0;
}
