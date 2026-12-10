SET SERVEROUTPUT ON

DECLARE
  v_guest_id guest.guest_id%TYPE;
  v_room_id room.room_id%TYPE;
  v_employee_id employee.employee_id%TYPE;
  v_reservation_id hotel_reservation.reservation_id%TYPE;
BEGIN
  INSERT INTO guest (full_name, email)
  VALUES ('Starter Guest', 'starter@example.invalid')
  RETURNING guest_id INTO v_guest_id;

  INSERT INTO room (room_number, room_type, nightly_rate)
  VALUES ('T-101', 'Test room', 80)
  RETURNING room_id INTO v_room_id;

  INSERT INTO employee (full_name, department)
  VALUES ('Starter Employee', 'Front desk')
  RETURNING employee_id INTO v_employee_id;

  hotel_api.book_room(
    v_guest_id,
    v_room_id,
    DATE '2030-01-10',
    DATE '2030-01-12',
    v_employee_id,
    v_reservation_id
  );
  DBMS_OUTPUT.PUT_LINE('Created reservation ' || v_reservation_id);

  hotel_api.cancel_reservation(v_reservation_id, v_employee_id, 'Smoke test');
  DBMS_OUTPUT.PUT_LINE('Cancelled reservation ' || v_reservation_id);
  ROLLBACK;
END;
/
